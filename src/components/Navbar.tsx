import Link from 'next/link';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import LogoutButton from './LogoutButton';

export default async function Navbar() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const session = token ? await verifyJWT(token) : null;

    return (
        <nav style={{ borderBottom: '1px solid #334155', padding: '1rem 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    Gerador de Desculpas
                </Link>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {session ? (
                        <>
                            <a href="/dashboard" style={{ fontSize: '0.9rem', color: '#cbd5e1', textDecoration: 'none', marginRight: '1rem', borderBottom: '1px solid transparent' }} className="hover-link">
                                Gerar Desculpa
                            </a>
                            <a href="/excuses" style={{ fontSize: '0.9rem', color: '#cbd5e1', textDecoration: 'none', marginRight: '1rem', borderBottom: '1px solid transparent' }} className="hover-link">
                                Minhas Desculpas
                            </a>
                            <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>Olá, <strong style={{ color: 'white' }}>{session.name as string || session.email as string}</strong></span>
                            <LogoutButton />
                        </>
                    ) : (
                        <>
                            <Link href="/auth/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                Entrar
                            </Link>
                            <Link href="/auth/register" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                Criar Conta
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
