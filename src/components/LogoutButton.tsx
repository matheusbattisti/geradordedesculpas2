'use client';

import { logout } from '@/actions/auth';

export default function LogoutButton() {
    return (
        <button
            onClick={() => logout()}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}
        >
            Sair
        </button>
    );
}
