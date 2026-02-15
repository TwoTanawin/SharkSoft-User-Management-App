"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getMe, login as apiLogin, register as apiRegister } from "@/lib/api";
import type { User } from "@/types/auth";

const TOKEN_KEY = "baddy_mm_token";

interface AuthState {
  token: string | null;
  user: User | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  register: (username: string, password: string, phone: string, email?: string) => Promise<{ otp_provisioning_uri: string }>;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStored = useCallback(async () => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem(TOKEN_KEY);
    if (!stored) {
      setLoading(false);
      return;
    }
    setToken(stored);
    try {
      const me = await getMe(stored);
      setUser(me);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStored();
  }, [loadStored]);

  const register = useCallback(
    async (username: string, password: string, phone: string, email?: string) => {
      const result = await apiRegister({
        username,
        password,
        phone,
        email: email || null,
        role: "manager",
      });
      return { otp_provisioning_uri: result.otp_provisioning_uri };
    },
    []
  );

  const login = useCallback(async (username: string, password: string) => {
    const { access_token } = await apiLogin({ username, password });
    localStorage.setItem(TOKEN_KEY, access_token);
    setToken(access_token);
    const me = await getMe(access_token);
    setUser(me);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) return;
    try {
      const me = await getMe(token);
      setUser(me);
    } catch {
      logout();
    }
  }, [token, logout]);

  const value: AuthContextValue = {
    token,
    user,
    loading,
    register,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
