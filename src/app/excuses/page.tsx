'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/Toast';
import Modal from '@/components/Modal';

interface Excuse {
    id: string;
    text: string;
    situation: string;
    createdAt: string;
    category: string;
}

export default function ExcusesPage() {
    const router = useRouter();
    const { showToast } = useToast();
    const [excuses, setExcuses] = useState<Excuse[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [excuseToDelete, setExcuseToDelete] = useState<string | null>(null);

    useEffect(() => {
        fetchExcuses();
    }, []);

    const fetchExcuses = async () => {
        try {
            const res = await fetch('/api/excuses');
            if (res.status === 401) {
                router.push('/auth/login');
                return;
            }
            const data = await res.json();
            if (data.excuses) setExcuses(data.excuses);
        } catch (error) {
            console.error('Failed to fetch excuses', error);
            showToast('Erro ao carregar desculpas', 'error');
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = (id: string) => {
        setExcuseToDelete(id);
        setDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        if (!excuseToDelete) return;

        try {
            const res = await fetch(`/api/excuses/${excuseToDelete}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setExcuses(prev => prev.filter(e => e.id !== excuseToDelete));
                showToast('Desculpa excluída com sucesso!', 'success');
            } else {
                showToast('Erro ao excluir', 'error');
            }
        } catch (error) {
            console.error('Failed to delete', error);
            showToast('Erro ao excluir', 'error');
        } finally {
            setDeleteModalOpen(false);
            setExcuseToDelete(null);
        }
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        showToast('Desculpa copiada!', 'success');
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Minhas Desculpas</h1>

            {loading ? (
                <p>Carregando...</p>
            ) : excuses.length === 0 ? (
                <p>Você ainda não gerou nenhuma desculpa.</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #334155' }}>
                                <th style={{ padding: '1rem', color: '#94a3b8' }}>Situação</th>
                                <th style={{ padding: '1rem', color: '#94a3b8' }}>Desculpa</th>
                                <th style={{ padding: '1rem', color: '#94a3b8' }}>Data</th>
                                <th style={{ padding: '1rem', color: '#94a3b8' }}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {excuses.map((excuse) => (
                                <tr key={excuse.id} style={{ borderBottom: '1px solid #1e293b' }}>
                                    <td style={{ padding: '1rem' }}>{excuse.situation}</td>
                                    <td style={{ padding: '1rem', maxWidth: '400px' }}>"{excuse.text}"</td>
                                    <td style={{ padding: '1rem', whiteSpace: 'nowrap' }}>
                                        {new Date(excuse.createdAt).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => handleCopy(excuse.text)}
                                            className="btn btn-secondary"
                                            style={{ padding: '0.5rem', fontSize: '0.8rem' }}
                                            title="Copiar"
                                        >
                                            📋 Copiar
                                        </button>
                                        <button
                                            onClick={() => confirmDelete(excuse.id)}
                                            className="btn btn-secondary"
                                            style={{ padding: '0.5rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}
                                            title="Excluir"
                                        >
                                            🗑️ Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Confirmar Exclusão"
                isDestructive
            >
                <p>Tem certeza que deseja apagar esta desculpa? Esta ação não pode ser desfeita.</p>
            </Modal>
        </div>
    );
}
