import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";

export function LoginPage({ configurationRequired = false }: { configurationRequired?: boolean }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(""); setMessage("");
    if (!supabase) return;
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
        if (error) throw error;
        if (!data.session) setMessage("Account created. Check your email to confirm your address, then sign in.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="auth-screen"><section className="auth-card">
    <div className="auth-mark">A</div><p className="auth-eyebrow">ASTRIXXY · CLIENT ACQUISITION OS</p>
    <h1>{configurationRequired ? "Connect your workspace" : mode === "signin" ? "Welcome back" : "Create your account"}</h1>
    <p className="auth-subtitle">{configurationRequired ? "Supabase Auth is ready in the app. Add the project URL and publishable key to enable sign-in." : "Sign in to securely access your client acquisition workspace."}</p>
    {configurationRequired ? <div className="auth-alert">Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> in your deployment environment. Never use a service-role or secret key in the browser.</div> : <>
      <form onSubmit={submit} className="auth-form">
        <label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
        <label>Password<input type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={e=>setPassword(e.target.value)} minLength={8} required placeholder="At least 8 characters"/></label>
        <button type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in securely" : "Create account"}</button>
      </form>
      {error && <p className="auth-error" role="alert">{error}</p>}
      {message && <p className="auth-message" role="status">{message}</p>}
      <button className="auth-switch" onClick={()=>{setMode(mode==="signin"?"signup":"signin");setError("");setMessage("");}}>{mode==="signin"?"New to ASTRIXXY? Create an account":"Already registered? Sign in"}</button>
    </>}
    <small className="auth-foot">Protected workspace · Supabase Authentication</small>
  </section></main>;
}
