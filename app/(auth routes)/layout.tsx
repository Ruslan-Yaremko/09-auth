import type { ReactNode } from "react";
import AuthNavigation from "@/components/AuthNavigation/AuthNavigation";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <>
      <AuthNavigation />
      <main>{children}</main>
    </>
  );
}