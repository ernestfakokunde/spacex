export type SignalType = 'Testnet Live' | 'Early Access' | 'Waitlist Open' | 'Beta Launch' | 'Mainnet Soon';
export type Status = 'Testnet' | 'Waitlist' | 'Beta' | 'Mainnet Soon';
export type Category = 'DeFi' | 'Infra' | 'L2' | 'AI' | 'NFT' | 'Gaming';
export type AirdropProbability = 'Low' | 'Medium' | 'High';

export type Signal = {
  id: string;
  source: 'X' | 'Blog' | 'Site' | 'Discord';
  signalType: SignalType;
  timestamp: Date;
  engagementSnapshot: number;
  description?: string;
};

export type Project = {
  id: string;
  name: string;
  logo?: string;
  category: Category;
  status: Status;
  signalType: SignalType;
  engagementScore: number;
  airdropProbability: AirdropProbability;
  description?: string;
  website?: string;
  twitter?: string;
  signals?: Signal[];
};
