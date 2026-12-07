"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import AuthNavigation from "@/components/AuthNavigation/AuthNavigation";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, [router]);

  return (
    <>
      <AuthNavigation />
      <main>{children}</main>
    </>
  );
}