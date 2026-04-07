export type View = 'dashboard' | 'transfers' | 'account-details' | 'card-management' | 'adjust-limits' | 'issue-card';

export interface Transaction {
  id: string;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: 'expense' | 'income';
  icon: string;
}

export interface Card {
  id: string;
  name: string;
  lastFour: string;
  type: 'physical' | 'virtual';
  expiry: string;
  cvv: string;
  limit: number;
  spent: number;
}
