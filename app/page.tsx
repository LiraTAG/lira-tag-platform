export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #000000, #07172a)',
        color: 'white',
        fontFamily: 'Arial',
        padding: '60px',
      }}
    >
      <h1
        style={{
          fontSize: '64px',
          fontWeight: 'bold',
          marginBottom: '20px',
        }}
      >
        LIRA TAG
      </h1>

      <p
        style={{
          fontSize: '22px',
          maxWidth: '700px',
          lineHeight: '1.6',
          color: '#9cc9ff',
        }}
      >
        A nova geração da mobilidade inteligente vinculada ao CPF.
      </p>

      <button
        style={{
          marginTop: '40px',
          background: '#22d3ee',
          color: 'black',
          border: 'none',
          padding: '18px 32px',
          borderRadius: '14px',
          fontSize: '18px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        Entrar na Plataforma
      </button>
    </main>
  );
}
