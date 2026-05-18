import { useState, useCallback, useEffect } from 'react';
import { connectFreighterWallet, isFreighterInstalled } from '../services/soroban';

export function useFreighter() {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    setInstalled(isFreighterInstalled());
  }, []);

  const connect = useCallback(async () => {
    const key = await connectFreighterWallet();
    if (key) {
      setPublicKey(key);
      setConnected(true);
    }
  }, []);

  const disconnect = useCallback(() => {
    setPublicKey(null);
    setConnected(false);
  }, []);

  return { publicKey, connected, installed, connect, disconnect };
}
