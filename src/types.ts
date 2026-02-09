// Type definitions for the expense tracker application
export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Utilities' | 'Health' | 'Other';

export const CATEGORIES: Category[] = ['Food', 'Transportation', 'Entertainment', 'Utilities', 'Health', 'Other'];

export const CATEGORY_COLORS: Record<Category, string> = {
  'Food': 'bg-orange-100 text-orange-800',
  'Transportation': 'bg-blue-100 text-blue-800',
  'Entertainment': 'bg-purple-100 text-purple-800',
  'Utilities': 'bg-green-100 text-green-800',
  'Health': 'bg-red-100 text-red-800',
  'Other': 'bg-gray-100 text-gray-800'
};
