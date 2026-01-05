type StatsCardVariant = 'success' | 'danger' | 'warning' | 'default';

interface StatsCardProps {
  title: string;
  value: number;
  variant?: StatsCardVariant;
}

export default function StatsCard({
  title,
  value,
  variant = 'default',
}: StatsCardProps) {
  const colorMap: Record<StatsCardVariant, { bg: string; text: string; border: string }> = {
    success: {
      bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      text: '#ffffff',
      border: '#10b981',
    },
    danger: {
      bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      text: '#ffffff',
      border: '#ef4444',
    },
    warning: {
      bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      text: '#ffffff',
      border: '#f59e0b',
    },
    default: {
      bg: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
      text: '#ffffff',
      border: '#6366f1',
    },
  };

  const colors = colorMap[variant];

  return (
    <div
      style={{
        background: colors.bg,
        borderRadius: '16px',
        padding: '24px',
        textAlign: 'center',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: `2px solid ${colors.border}`,
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      }}
    >
      <div
        style={{
          fontSize: '0.875rem',
          fontWeight: 600,
          color: colors.text,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          opacity: 0.95,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: '3rem',
          fontWeight: 800,
          color: colors.text,
          lineHeight: 1,
          margin: 0,
        }}
      >
        {value.toLocaleString()}
      </div>
    </div>
  );
}
