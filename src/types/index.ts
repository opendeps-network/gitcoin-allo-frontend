export interface Project {
  id: number;
  owner: string;
  name: string;
  description: string;
  matchMultiplier: number;
}

export interface MatchingResult {
  projectId: number;
  matchAmount: number;
}

export interface Contribution {
  donor: string;
  projectId: number;
  amount: number;
}
