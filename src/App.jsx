import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8083";

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Brand() {
  return <div className="brand" aria-label="Toyota Kirloskar Motor"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span><span className="brand-name"><strong>TOYOTA</strong><small>KIRLOSKAR MOTOR</small></span></div>;
}

function Shell({ children, authenticated = false }) {
  const [profile, setProfile] = useState(() => JSON.parse(sessionStorage.getItem("diagnostiqaiProfile") || "null"));
  const [open, setOpen] = useState(false);
  async function logout() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/logout`, { method: "POST", credentials: "include" });
      if (!response.ok) throw new Error("Logout failed. Please try again.");
      sessionStorage.removeItem("diagnostiqaiProfile");
      navigate("/login");
    } catch (error) { window.alert(error.message); }
  }
  useEffect(() => {
    if (!authenticated) return;
    fetch(`${API_BASE_URL}/api/users/me`, { credentials: "include" }).then(r => r.ok ? r.json() : null).then(user => {
      if (user) { sessionStorage.setItem("diagnostiqaiProfile", JSON.stringify(user)); setProfile(user); }
    }).catch(() => {});
  }, [authenticated]);
  return <main className="page-shell"><header className="topbar"><Brand /><span className="product-label">MAINTENANCE INTELLIGENCE</span>{authenticated && <div className="profile-menu"><button className="profile-trigger" onClick={() => setOpen(!open)} aria-expanded={open}><span className="profile-avatar">{(profile?.username || "U").slice(0,1).toUpperCase()}</span>{profile?.username || "Account"}<span>⌄</span></button>{open && <div className="profile-dropdown"><strong>{profile?.username || "Account"}</strong><small>{profile?.role || ""}</small><button onClick={logout}>Log out</button></div>}</div>}</header>{children}<footer className="page-footer"><span>DIAGNOSTIQAI <i>·</i> MAINTENANCE ENGINEERING</span><span>TOYOTA KIRLOSKAR MOTOR</span></footer></main>;
}

function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Unable to sign in. Check your username and password.");
      sessionStorage.setItem("diagnostiqaiProfile", JSON.stringify({ username: result.username, role: result.role }));
      navigate(String(result.role).toUpperCase() === "ADMIN" ? "/admin" : "/home");
    } catch (err) { setError(err.message || "Unable to reach the service. Please try again."); }
    finally { setBusy(false); }
  }

  return <Shell><section className="auth-layout" aria-labelledby="login-title">
    <div className="intro"><div className="eyebrow"><span /> BUILT FOR THE PEOPLE WHO KEEP US MOVING</div><h1>Good to have<br />you back<span className="period">.</span></h1><p>Sign in to continue supporting safer, more reliable operations across your plant.</p><div className="intro-rule"><span /></div><div className="intro-foot"><span>02</span><span>RELIABILITY STARTS WITH A BETTER QUESTION</span></div></div>
    <div className="form-panel"><div className="form-topline"><span>DIAGNOSTIQAI</span><span>TEAM ACCESS · 02</span></div><h2 id="login-title">Sign in</h2><p className="form-subtitle">Use your DiagnostiqAI account to continue.</p>
      <form onSubmit={submit} noValidate>
        <label htmlFor="username">Username</label><input id="username" name="username" autoComplete="username" value={form.username} onChange={event => setForm(current => ({ ...current, username: event.target.value }))} placeholder="Your username" required />
        <label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={event => setForm(current => ({ ...current, password: event.target.value }))} placeholder="Your password" required />
        {error && <div className="error-message" role="alert">{error}</div>}
        <button className="submit-button" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}<span aria-hidden="true">↗</span></button>
      </form>
      <div className="login-link">New user? <a href="/register" onClick={event => { event.preventDefault(); navigate("/register"); }}>Sign up here</a></div><div className="form-bottom"><span>SECURE TEAM ACCESS</span><span>TKM · INDIA</span></div>
    </div>
  </section></Shell>;
}

function RegisterPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "We couldn’t create your account. Please check your details and try again.");
      navigate("/login");
    } catch (err) { setError(err.message || "Unable to reach the service. Please try again."); }
    finally { setBusy(false); }
  }
  return <Shell><section className="auth-layout" aria-labelledby="signup-title">
    <div className="intro"><div className="eyebrow"><span /> BUILT FOR THE PEOPLE WHO KEEP US MOVING</div><h1>Keep every<br />line moving<span className="period">.</span></h1><p>One place to capture equipment issues, share knowledge, and get your operation back on track.</p><div className="intro-rule"><span /></div><div className="intro-foot"><span>01</span><span>RELIABILITY STARTS WITH A BETTER QUESTION</span></div></div>
    <div className="form-panel"><div className="form-topline"><span>DIAGNOSTIQAI</span><span>NEW ACCOUNT · 01</span></div><h2 id="signup-title">Create your account</h2><p className="form-subtitle">Join your team’s maintenance workspace.</p>
      <form onSubmit={submit} noValidate><label htmlFor="reg-username">Username</label><input id="reg-username" name="username" autoComplete="username" value={form.username} onChange={event => setForm(current => ({ ...current, username: event.target.value }))} placeholder="Your name or team ID" required maxLength={80} /><label htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={event => setForm(current => ({ ...current, email: event.target.value }))} placeholder="name@company.com" required maxLength={254} /><label htmlFor="reg-password">Password</label><input id="reg-password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={event => setForm(current => ({ ...current, password: event.target.value }))} placeholder="Create a strong password" required minLength={8} /><p className="password-hint">At least 8 characters, with uppercase, lowercase, a number and a symbol.</p>{error && <div className="error-message" role="alert">{error}</div>}<button className="submit-button" type="submit" disabled={busy}>{busy ? "Creating account…" : "Sign up"}<span aria-hidden="true">↗</span></button></form>
      <div className="login-link">Already a user? <a href="/login" onClick={event => { event.preventDefault(); navigate("/login"); }}>Log in here</a></div><div className="form-bottom"><span>SECURE TEAM ACCESS</span><span>TKM · INDIA</span></div>
    </div>
  </section></Shell>;
}

function Destination({ admin }) {
  return <Shell authenticated><section className="login-placeholder"><div className="eyebrow"><span /> DIAGNOSTIQAI · {admin ? "ADMIN" : "EMPLOYEE"}</div><h1>{admin ? "Admin<br/>dashboard" : "Welcome<br/>to your workspace"}<span className="period">.</span></h1><p>Sign in was successful. Your {admin ? "admin dashboard" : "customer home"} is ready for the next feature.</p><button className="submit-button" onClick={() => navigate("/login")}>Back to sign in <span aria-hidden="true">↗</span></button></section></Shell>;
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => { const update = () => setPath(window.location.pathname); window.addEventListener("popstate", update); return () => window.removeEventListener("popstate", update); }, []);
  if (path === "/login") return <LoginPage />;
  if (path === "/admin") return <Destination admin />;
  if (path === "/home") return <Destination admin={false} />;
  return <RegisterPage />;
}
