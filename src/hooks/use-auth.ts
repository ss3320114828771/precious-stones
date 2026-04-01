/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  name: string | null;
  role: 'USER' | 'ADMIN';
  createdAt?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name?: string;
  email: string;
  password: string;
}

interface UseAuthReturn extends AuthState {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  register: (credentials: RegisterCredentials) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  hasRole: (role: string | string[]) => boolean;
  canAccess: (resourceUserId?: string) => boolean;
  refresh: () => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    isAdmin: false,
  });

  // Fetch current user
  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me');
      
      if (res.ok) {
        const data = await res.json();
        const user = data.user;
        
        setState({
          user,
          isLoading: false,
          isAuthenticated: true,
          isAdmin: user?.role === 'ADMIN',
        });
      } else {
        setState({
          user: null,
          isLoading: false,
          isAuthenticated: false,
          isAdmin: false,
        });
      }
    } catch (error) {
      console.error('Fetch user error:', error);
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        isAdmin: false,
      });
    }
  }, []);

  // Login
  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await res.json();

      if (res.ok) {
        await fetchUser();
        router.push('/');
        router.refresh();
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, [fetchUser, router]);

  // Register
  const register = useCallback(async (credentials: RegisterCredentials) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await res.json();

      if (res.ok) {
        router.push('/login?registered=true');
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Registration failed' };
      }
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, [router]);

  // Logout
  const logout = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      if (res.ok) {
        setState({
          user: null,
          isLoading: false,
          isAuthenticated: false,
          isAdmin: false,
        });
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [router]);

  // Check if user has specific role
  const hasRole = useCallback((role: string | string[]) => {
    if (!state.user) return false;
    
    if (Array.isArray(role)) {
      return role.includes(state.user.role);
    }
    
    return state.user.role === role;
  }, [state.user]);

  // Check if user can access resource (owner or admin)
  const canAccess = useCallback((resourceUserId?: string) => {
    if (!state.user) return false;
    if (state.isAdmin) return true;
    if (resourceUserId) return state.user.id === resourceUserId;
    return true;
  }, [state.user, state.isAdmin]);

  // Refresh user data
  const refresh = useCallback(async () => {
    await fetchUser();
  }, [fetchUser]);

  // Load user on mount
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return {
    // State
    user: state.user,
    isLoading: state.isLoading,
    isAuthenticated: state.isAuthenticated,
    isAdmin: state.isAdmin,
    
    // Methods
    login,
    register,
    logout,
    hasRole,
    canAccess,
    refresh,
  };
}