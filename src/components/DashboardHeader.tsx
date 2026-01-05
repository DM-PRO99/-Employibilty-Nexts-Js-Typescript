interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
}

export default function DashboardHeader({
  title,
  subtitle,
}: DashboardHeaderProps) {
  return (
    <header style={{ marginBottom: '32px' }}>
      <h1
        style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          margin: '0 0 8px 0',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.2,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontSize: '1.125rem',
            color: '#718096',
            margin: 0,
            fontWeight: 500,
          }}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
