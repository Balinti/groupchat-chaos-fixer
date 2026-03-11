"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface UserInfo {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
}

interface AuthContextType {
  user: UserInfo | null;
  loading: boolean;
  signOut: () => void;
  anonId: string;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signOut: () => {},
  anonId: "",
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [anonId, setAnonId] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("user_info");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem("user_info");
      }
    }
    // Get or create anonId
    try {
      const ws = JSON.parse(localStorage.getItem("gcf_workspace") || "{}");
      if (ws.anonId) {
        setAnonId(ws.anonId);
      } else {
        const id = Math.random().toString(36).substring(2) + Date.now().toString(36);
        setAnonId(id);
      }
    } catch {
      const id = Math.random().toString(36).substring(2) + Date.now().toString(36);
      setAnonId(id);
    }
    setLoading(false);
  }, []);

  const signOut = () => {
    localStorage.removeItem("user_info");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut, anonId }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
