
import { create } from 'zustand'
import type { AuthState, User } from '../types'
import { getCurrentUser, signIn as apiSignIn, signOut as apiSignOut, signUp as apiSignUp } from '../services/auth'

type Actions = {
  init: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: Pick<User,'email'|'password'|'name'>) => Promise<void>;
  signOut: () => void;
}

export const useAuth = create<AuthState & Actions>((set)=> ({
  user: null, isLoading: true, error: null,

  init: () => { set({ user: getCurrentUser(), isLoading: false, error: null }); },

  signIn: async (email, password) => {
    set({ isLoading: true, error: null });
    try { const u = await apiSignIn(email, password); set({ user: u, isLoading: false }); }
    catch (e:any){ set({ error: e.message || 'Ошибка входа', isLoading: false }); }
  },

  signUp: async (data) => {
    set({ isLoading: true, error: null });
    try { const u = await apiSignUp(data); set({ user: u, isLoading: false }); }
    catch (e:any){ set({ error: e.message || 'Ошибка регистрации', isLoading: false }); }
  },

  signOut: () => { apiSignOut(); set({ user: null }); }
}));
