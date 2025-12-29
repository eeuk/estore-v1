export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #FFEBEE 0%, #FCE4EC 50%, #E3F2FD 100%)',
      padding: '4rem 2rem',
      textAlign: 'center' as const,
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{
        fontSize: 'clamp(3rem, 10vw, 7rem)',
        fontWeight: 900,
        background: 'linear-gradient(45deg, #D32F2F, #EC407A, #3949AB)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '2rem'
      }}>
        Fashion Store
      </h1>
      <p style={{ fontSize: '2rem', color: '#374151', marginBottom: '4rem' }}>
        Next.js 15 + TypeScript + WPGraphQL
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          padding: '2.5rem',
          background: 'rgba(255,255,255,0.9)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
          border: '1px solid rgba(255,255,255,0.5)'
        }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#D32F2F', marginBottom: '1rem' }}>
            🛒 WooCommerce Ready
          </h3>
          <p>WPGraphQL products loading tomorrow</p>
        </div>
        <div style={{
          padding: '2.5rem',
          background: 'rgba(255,255,255,0.9)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
          border: '1px solid rgba(255,255,255,0.5)'
        }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#EC407A', marginBottom: '1rem' }}>
            ⚡ Lightning Fast
          </h3>
          <p>Next.js 15 + ISR caching</p>
        </div>
      </div>
    </main>
  );
}
