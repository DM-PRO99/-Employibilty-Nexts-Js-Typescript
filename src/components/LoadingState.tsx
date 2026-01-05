export default function LoadingState() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '500px',
        gap: '24px',
      }}
    >
      <div
        style={{
          width: '60px',
          height: '60px',
          border: '5px solid #e2e8f0',
          borderTop: '5px solid #6366f1',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }}
      />
      <p
        style={{
          fontSize: '1.125rem',
          color: '#718096',
          fontWeight: 500,
          margin: 0,
        }}
      >
        Cargando personajes...
      </p>
      <style>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
