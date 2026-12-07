"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getMe } from "@/lib/api/clientApi";
import useAuthStore from "@/lib/store/authStore";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      setLoading(true);

      try {
        const user = await getMe();

        if (isMounted) {
          setUser(user);
        }
      } catch {
        if (isMounted) {
          clearAuth();
          router.replace("/sign-in");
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
  }, [pathname, router, setUser, setLoading, clearAuth]);

  return <>{children}</>;
}