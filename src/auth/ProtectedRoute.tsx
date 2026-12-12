import type { ReactNode } from "react";
import { useAuth } from "./AuthProvider";
import { LoginPage } from "./LoginPage";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading, configured } = useAuth();
  if (!configured) return <LoginPage configurationRequired />;
  if (loading) return <div className="auth-screen"><div className="auth-card"><div className="auth-mark">A</div><h1>Checking your session</h1><p>Securely restoring your ASTRIXXY workspace…</p></div></div>;
  if (!user) return <LoginPage />;
  return <>{children}</>;
}
