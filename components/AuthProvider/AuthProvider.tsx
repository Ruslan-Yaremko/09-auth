"use client";

import { useEffect, type ReactNode } from "react";
import { getMe } from "@/lib/api/clientApi";
import useAuthStore from "@/lib/store/authStore";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        const user = await getMe();

        if (isMounted) {
          setUser(user);
        }
      } catch {
        if (isMounted) {
          clearAuth();
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [setUser, setLoading, clearAuth]);

  return <>{children}</>;
}