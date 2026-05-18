import { Project, MatchingResult, Contribution } from '../types';

const BASE_URL = '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  getProjects: () => request<Project[]>('/projects'),
  createProject: (data: { name: string; description: string; owner: string }) =>
    request<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  contribute: (data: Contribution) =>
    request<{ success: boolean }>('/voting/contribute', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getMatchingResults: () => request<MatchingResult[]>('/voting/matching'),
  fundMatchingPool: (amount: number) =>
    request<{ matchingPool: number }>('/voting/pool', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    }),
  getMatchingPool: () => request<{ matchingPool: number }>('/voting/pool'),
};
