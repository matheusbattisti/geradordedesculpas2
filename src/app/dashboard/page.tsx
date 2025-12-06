'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Excuse {
    id: string;
    text: string;
    situation: string;
    createdAt: string;
}

export default function Dashboard() {
    const router = useRouter();
    const [situation, setSituation] = useState('');
    const [loading, setLoading] = useState(false);
    const [excuses, setExcuses] = useState<Excuse[]>([]);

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
        }
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!situation.trim()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/excuses/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ situation }),
            });

            if (res.status === 401) {
                router.push('/auth/login');
                return;
            }

            const data = await res.json();
            if (data.excuse) {
                setExcuses([data.excuse, ...excuses]);
                setSituation(''); // Clear input or keep it? Clear it.
            }
        } catch (error) {
            console.error('Failed to generate', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Gerador de Desculpas</h1>
                <p style={{ color: '#94a3b8' }}>Diga-nos o problema, nós damos a solução.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                {/* Generator Section */}
                <div className="card">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Nova Desculpa</h2>
                    <form onSubmit={handleGenerate}>
                        <div className="input-group">
                            <label className="input-label" htmlFor="situation">Qual é a situação?</label>
                            <textarea
                                id="situation"
                                className="input"
                                rows={4}
                                placeholder="Ex: Cheguei atrasado no trabalho..."
                                value={situation}
                                onChange={(e) => setSituation(e.target.value)}
                                style={{ resize: 'none' }}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading || !situation.trim()}>
                            {loading ? 'Gerando...' : 'Gerar Desculpa'}
                        </button>
                    </form>
                </div>

                {/* Values/History Section */}
                <div>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Histórico</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {excuses.length === 0 ? (
                            <p style={{ color: '#64748b', fontStyle: 'italic' }}>Nenhuma desculpa gerada ainda.</p>
                        ) : (
                            excuses.map((excuse) => (
                                <div key={excuse.id} className="card" style={{ padding: '1.5rem', background: '#1e293b' }}>
                                    <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>"{excuse.text}"</p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#64748b' }}>
                                        <span>Situação: {excuse.situation}</span>
                                        <span>{new Date(excuse.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
