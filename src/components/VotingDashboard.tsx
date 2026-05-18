import { useState, useEffect } from 'react';
import { Project, MatchingResult } from '../types';
import { api } from '../services/api';
import { MatchingPoolCard } from './MatchingPoolCard';

interface VotingDashboardProps {
  publicKey: string | null;
}

export function VotingDashboard({ publicKey }: VotingDashboardProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [results, setResults] = useState<MatchingResult[]>([]);
  const [matchingPool, setMatchingPool] = useState(0);
  const [amounts, setAmounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getProjects().then(setProjects).catch(console.error);
    api.getMatchingPool().then(r => setMatchingPool(r.matchingPool)).catch(console.error);
  }, []);

  const handleContribute = async (projectId: number) => {
    if (!publicKey) return;
    const amount = amounts[projectId];
    if (!amount || amount <= 0) return;

    setLoading(true);
    try {
      await api.contribute({ donor: publicKey, projectId, amount });
      setAmounts(prev => ({ ...prev, [projectId]: 0 }));
    } finally {
      setLoading(false);
    }
  };

  const calculateMatches = async () => {
    setLoading(true);
    try {
      const r = await api.getMatchingResults();
      setResults(r);
    } finally {
      setLoading(false);
    }
  };

  const matchMap = new Map<number, number>();
  results.forEach(r => matchMap.set(r.projectId, r.matchAmount));

  return (
    <div style={styles.container}>
      <MatchingPoolCard poolAmount={matchingPool} />

      <div style={styles.controls}>
        <button onClick={calculateMatches} disabled={loading} style={styles.button}>
          {loading ? 'Calculating...' : 'Calculate Matching'}
        </button>
      </div>

      <div style={styles.grid}>
        {projects.map(project => (
          <div key={project.id} style={styles.card}>
            <h3 style={styles.projectName}>{project.name}</h3>
            <p style={styles.projectDesc}>{project.description}</p>
            <p style={styles.donors}>
              Match: {matchMap.has(project.id) ? `${matchMap.get(project.id)!} XLM` : 'Pending'}
            </p>

            {publicKey && (
              <div style={styles.contribute}>
                <input
                  type="number"
                  min={1}
                  placeholder="Amount"
                  value={amounts[project.id] || ''}
                  onChange={e => setAmounts(prev => ({ ...prev, [project.id]: Number(e.target.value) }))}
                  style={styles.input}
                />
                <button
                  onClick={() => handleContribute(project.id)}
                  disabled={loading || !amounts[project.id]}
                  style={styles.smallButton}
                >
                  Vote
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: '960px', margin: '0 auto', padding: '2rem' },
  controls: { display: 'flex', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0' },
  grid: { display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' },
  card: {
    background: '#111827',
    border: '1px solid #1f2937',
    borderRadius: '10px',
    padding: '1.25rem',
  },
  projectName: { margin: '0 0 0.25rem', color: '#f1f5f9', fontSize: '1.1rem' },
  projectDesc: { margin: '0 0 0.75rem', color: '#94a3b8', fontSize: '0.85rem' },
  donors: { margin: '0 0 0.75rem', color: '#60a5fa', fontSize: '0.9rem', fontWeight: 600 },
  contribute: { display: 'flex', gap: '0.5rem' },
  input: {
    flex: 1,
    padding: '0.5rem',
    borderRadius: '6px',
    border: '1px solid #374151',
    background: '#1f2937',
    color: '#f1f5f9',
  },
  button: {
    padding: '0.6rem 1.5rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
  },
  smallButton: {
    padding: '0.4rem 0.8rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 600,
  },
};
