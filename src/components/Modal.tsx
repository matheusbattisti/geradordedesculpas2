'use client';

import { ReactNode } from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    children: ReactNode;
    confirmJson?: string;
    isDestructive?: boolean;
}

export default function Modal({ isOpen, onClose, onConfirm, title, children, isDestructive = false }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 50
        }}>
            <div style={{
                backgroundColor: 'var(--secondary)',
                padding: '2rem',
                borderRadius: '1rem',
                maxWidth: '500px',
                width: '90%',
                border: '1px solid #334155'
            }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h2>
                <div style={{ marginBottom: '2rem', color: '#cbd5e1' }}>
                    {children}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button onClick={onClose} className="btn btn-secondary">
                        Cancelar
                    </button>
                    <button
                        onClick={onConfirm}
                        className="btn"
                        style={{
                            backgroundColor: isDestructive ? 'var(--danger)' : 'var(--primary)',
                            color: 'white'
                        }}
                    >
                        Confirmar
                    </button>
                </div>
            </div>
        </div>
    );
}
