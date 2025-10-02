
export type Role = 'user' | 'admin';

export type User = {
  id: number;
  email: string;
  password: string;
  name: string;
  role: Role;
};

export type Pet = {
  id: number;
  userId: number;
  name: string;
  type: 'Кот';
  breed?: string;
  photo?: string;
  description?: string;
  contacts: string;
  dateLost: string;
};

export type AuthState = {
  user: User | null;
  isLoading: boolean;
  error: string | null;
};
