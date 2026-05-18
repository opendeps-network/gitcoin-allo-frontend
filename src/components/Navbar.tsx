interface NavbarProps {
  connected: boolean;
  publicKey: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
  installed: boolean;
}

export function Navbar({ connected, publicKey, onConnect, onDisconnect, installed }: NavbarProps) {
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>Gitcoin Allo · OpenDeps</div>
      <div>
        {!installed ? (
          <span style={styles.warning}>Install Freighter wallet</span>
        ) : connected && publicKey ? (
          <div style={styles.walletInfo}>
            <span style={styles.address}>
              {publicKey.slice(0, 6)}...{publicKey.slice(-4)}
            </span>
            <button onClick={onDisconnect} style={styles.button}>Disconnect</button>
          </div>
        ) : (
          <button onClick={onConnect} style={styles.button}>Connect Freighter</button>
        )}
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    background: '#0a0a1a',
    color: '#fff',
    borderBottom: '1px solid #1a1a3a',
  },
  brand: { fontWeight: 700, fontSize: '1.2rem' },
  warning: { color: '#f59e0b', fontSize: '0.85rem' },
  walletInfo: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  address: { fontFamily: 'monospace', fontSize: '0.85rem', color: '#94a3b8' },
  button: {
    padding: '0.5rem 1rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 600,
  },
};
