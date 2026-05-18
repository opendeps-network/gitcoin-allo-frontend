interface MatchingPoolCardProps {
  poolAmount: number;
}

export function MatchingPoolCard({ poolAmount }: MatchingPoolCardProps) {
  return (
    <div style={styles.card}>
      <h3 style={styles.label}>Matching Pool</h3>
      <p style={styles.amount}>{poolAmount.toLocaleString()} XLM</p>
      <p style={styles.sub}>Community-sourced matching funds</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: 'linear-gradient(135deg, #1e3a5f, #0a1628)',
    border: '1px solid #2a4a7f',
    borderRadius: '12px',
    padding: '1.5rem',
    textAlign: 'center',
  },
  label: { margin: 0, fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' },
  amount: { fontSize: '2.5rem', fontWeight: 700, margin: '0.5rem 0', color: '#60a5fa' },
  sub: { fontSize: '0.8rem', color: '#64748b', margin: 0 },
};
