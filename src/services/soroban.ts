import {
  isAllowed,
  isConnected,
  getPublicKey,
  signTransaction,
} from '@stellar/freighter-api';

export interface SorobanContract {
  contribute(donor: string, projectId: number, amount: number): Promise<string>;
  calculateMatching(): Promise<void>;
  distribute(projectId: number): Promise<string>;
}

export async function connectFreighterWallet(): Promise<string | null> {
  if (!isConnected()) {
    alert('Please install Freighter wallet extension');
    return null;
  }
  const pubKey = await getPublicKey();
  return pubKey;
}

export async function signSorobanTx(xdr: string): Promise<string> {
  return signTransaction(xdr);
}

export function isFreighterInstalled(): boolean {
  return isConnected();
}
