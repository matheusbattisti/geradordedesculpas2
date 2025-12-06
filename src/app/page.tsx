import Link from "next/link";
import { cookies } from "next/headers";

export default async function Home() {
  const token = (await cookies()).get('token')?.value;
  const isLoggedIn = !!token;

  return (
    <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
      <header style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #8b5cf6, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Nunca mais fique sem resposta.
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 2rem' }}>
          O Gerador de Desculpas Inteligente que salva sua pele em qualquer situação.
          Desde atrasos no trabalho até eventos sociais indesejados.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href={isLoggedIn ? "/dashboard" : "/auth/register"} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            {isLoggedIn ? "Gerar Desculpa" : "Começar Agora"}
          </Link>
          <Link href="#como-funciona" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Saiba Mais
          </Link>
        </div>
      </header>

      <section id="como-funciona" style={{ padding: '4rem 0', borderTop: '1px solid #1e293b' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem' }}>Como Funciona</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>1. Descreva a Situação</h3>
            <p style={{ color: '#cbd5e1' }}>Conte-nos brevemente o que aconteceu. "Acrasei para o trabalho", "Esqueci o aniversário".</p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>2. Gere a Desculpa</h3>
            <p style={{ color: '#cbd5e1' }}>Nossa IA (ou algoritmo super avançado) criará a desculpa perfeita para o seu contexto.</p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>3. Salve e Use</h3>
            <p style={{ color: '#cbd5e1' }}>Guarde suas melhores desculpas ou copie e envie direto no WhatsApp.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
