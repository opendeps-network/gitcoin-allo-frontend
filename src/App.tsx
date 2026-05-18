import { useFreighter } from './hooks/useFreighter';
import { Navbar } from './components/Navbar';
import { VotingDashboard } from './components/VotingDashboard';

export default function App() {
  const { publicKey, connected, installed, connect, disconnect } = useFreighter();

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a1a', color: '#f1f5f9' }}>
      <Navbar
        connected={connected}
        publicKey={publicKey}
        onConnect={connect}
        onDisconnect={disconnect}
        installed={installed}
      />
      <VotingDashboard publicKey={publicKey} />
    </div>
  );
}
