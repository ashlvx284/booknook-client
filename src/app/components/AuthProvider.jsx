"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const AuthContext = createContext({
  user: null,
  session: null,
  loading: true,
  refreshSession: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncJwtToken = useCallback(async (currentUser) => {
    if (typeof window === "undefined") return;

    if (!currentUser?.email) {
      localStorage.removeItem("booknook_token");
      localStorage.removeItem("token");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/jwt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: currentUser.email,
          name: currentUser.name || "",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success && data?.token) {
        localStorage.setItem("booknook_token", data.token);
      }
    } catch (error) {
      console.error("Failed to sync JWT token:", error);
    }
  }, []);

  const fetchSession = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/auth/get-session", {
        method: "GET",
        cache: "no-store",
      });

      if (!res.ok) {
        setUser(null);
        setSession(null);
        await syncJwtToken(null);
        return;
      }

      const data = await res.json();
      const nextUser = data?.user ?? null;
      const nextSession = data?.session ?? null;

      setUser(nextUser);
      setSession(nextSession);
      await syncJwtToken(nextUser);
    } catch (error) {
      console.error("Failed to fetch session:", error);
      setUser(null);
      setSession(null);
      await syncJwtToken(null);
    } finally {
      setLoading(false);
    }
  }, [syncJwtToken]);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        refreshSession: fetchSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
