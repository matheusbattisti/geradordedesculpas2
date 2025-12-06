'use client';
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [touched, setTouched] = useState(false);

    // Validation Logic
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(formData.email);
    const doPasswordsMatch = formData.password === formData.confirmPassword;

    const passwordRequirements = [
        { label: "Pelo menos 8 caracteres", test: (p: string) => p.length >= 8 },
        { label: "Uma letra maiúscula", test: (p: string) => /[A-Z]/.test(p) },
        { label: "Um número", test: (p: string) => /[0-9]/.test(p) },
        { label: "Um caractere especial", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
    ];

    const strengthScore = passwordRequirements.reduce((acc, req) => acc + (req.test(formData.password) ? 1 : 0), 0);
    const isPasswordStrong = strengthScore === passwordRequirements.length;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setTouched(true);

        if (!isEmailValid) {
            setError("Email inválido.");
            return;
        }
        if (!doPasswordsMatch) {
            setError("As senhas não coincidem.");
            return;
        }
        if (!isPasswordStrong) {
            setError("A senha não é forte o suficiente.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Registration failed');
            }

            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 200px)', padding: '2rem 0' }}>
            <div className="card" style={{ width: '100%', maxWidth: '450px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.5rem' }}>Criar Conta</h1>

                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="name">Nome</label>
                        <input
                            type="text"
                            id="name"
                            className="input"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="input"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            style={{ borderColor: touched && !isEmailValid ? 'var(--danger)' : '' }}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="password">Senha</label>
                        <input
                            type="password"
                            id="password"
                            className="input"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                        {/* Visual Strength Meter */}
                        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.25rem', height: '4px' }}>
                            {[1, 2, 3, 4].map((level) => (
                                <div key={level} style={{
                                    flex: 1,
                                    background: strengthScore >= level ? (strengthScore === 4 ? 'var(--success)' : (strengthScore > 2 ? 'orange' : 'var(--danger)')) : '#334155',
                                    borderRadius: '2px',
                                    transition: 'background 0.3s'
                                }} />
                            ))}
                        </div>
                        <ul style={{ listStyle: 'none', marginTop: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                            {passwordRequirements.map((req, i) => (
                                <li key={i} style={{ color: req.test(formData.password) ? 'var(--success)' : '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>{req.test(formData.password) ? '✔' : '○'}</span> {req.label}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="confirmPassword">Confirmar Senha</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            className="input"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            style={{ borderColor: formData.confirmPassword && !doPasswordsMatch ? 'var(--danger)' : (doPasswordsMatch && formData.confirmPassword ? 'var(--success)' : '') }}
                            required
                        />
                        {formData.confirmPassword && !doPasswordsMatch && <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>As senhas não coincidem</span>}
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '1rem', opacity: (!isPasswordStrong || !doPasswordsMatch || !isEmailValid) ? 0.7 : 1 }}
                        disabled={loading} // Allow click to show errors, but validated in handler
                    >
                        {loading ? 'Criando...' : 'Cadastrar'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                    Já tem uma conta? <Link href="/auth/login" style={{ color: 'var(--primary)' }}>Entrar</Link>
                </p>
            </div>
        </div>
    );
}
