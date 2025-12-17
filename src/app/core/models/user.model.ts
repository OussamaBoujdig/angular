export interface User {
  email: string;
  role: 'admin';
  name: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}



