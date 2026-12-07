
import type { ReactNode } from "react";
import AuthProvider from "@/components/AuthProvider/AuthProvider";
import AuthNavigation from "@/components/AuthNavigation/AuthNavigation";

interface PrivateLayoutProps {
  children: ReactNode;
}

export default function PrivateLayout({ children }: PrivateLayoutProps) {
  return (
    <AuthProvider>
      <AuthNavigation />
      <main>{children}</main>
    </AuthProvider>
  );
}