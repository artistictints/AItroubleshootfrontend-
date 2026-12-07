import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Brand() {
  return (
    <div className="brand" aria-label="Toyota Kirloskar Motor">
      <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-name"><strong>TOYOTA</strong><small>KIRLOSKAR MOTOR</small></span>
    </div>
  );
}

function RegisterPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function update(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    if (error) setError("");
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "We couldn’t create your account. Please check your details and try again.");
      }
      navigate("/login");
    } catch (err) {
      setError(err.message || "Unable to reach the service. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar"><Brand /><span className="product-label">MAINTENANCE INTELLIGENCE</span></header>
      <section className="auth-layout" aria-labelledby="signup-title">
        <div className="intro">
          <div className="eyebrow"><span /> BUILT FOR THE PEOPLE WHO KEEP US MOVING</div>
          <h1>Keep every<br />line moving<span className="period">.</span></h1>
          <p>One place to capture equipment issues, share knowledge, and get your operation back on track.</p>
          <div className="intro-rule"><span /></div>
          <div className="intro-foot"><span>01</span><span>RELIABILITY STARTS WITH A BETTER QUESTION</span></div>
        </div>
        <div className="form-panel">
          <div className="form-topline"><span>DIAGNOSTIQAI</span><span>NEW ACCOUNT · 01</span></div>
          <h2 id="signup-title">Create your account</h2>
          <p className="form-subtitle">Join your team’s maintenance workspace.</p>
          <form onSubmit={submit} noValidate>
            <label htmlFor="username">Username</label>
            <input id="username" name="username" autoComplete="username" value={form.username} onChange={update} placeholder="Your name or team ID" required maxLength={80} />
            <label htmlFor="email">Work email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} placeholder="name@company.com" required maxLength={254} />
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={update} placeholder="Create a strong password" required minLength={8} />
            <p className="password-hint">At least 8 characters, with uppercase, lowercase, a number and a symbol.</p>
            {error && <div className="error-message" role="alert">{error}</div>}
            <button className="submit-button" type="submit" disabled={busy}>{busy ? "Creating account…" : "Sign up"}<span aria-hidden="true">↗</span></button>
          </form>
          <div className="login-link">Already a user? <a href="/login" onClick={event => { event.preventDefault(); navigate("/login"); }}>Log in here</a></div>
          <div className="form-bottom"><span>SECURE TEAM ACCESS</span><span>TKM · INDIA</span></div>
        </div>
      </section>
      <footer className="page-footer"><span>DIAGNOSTIQAI <i>·</i> MAINTENANCE ENGINEERING</span><span>TOYOTA KIRLOSKAR MOTOR</span></footer>
    </main>
  );
}

function LoginPage() {
  return (
    <main className="page-shell">
      <header className="topbar"><Brand /><span className="product-label">MAINTENANCE INTELLIGENCE</span></header>
      <section className="login-placeholder">
        <div className="eyebrow"><span /> DIAGNOSTIQAI</div>
        <h1>Welcome<br />back<span className="period">.</span></h1>
        <p>Your account is ready. Login will be available when the authentication endpoint is connected.</p>
        <button className="submit-button" onClick={() => navigate("/register")}>Back to sign up <span aria-hidden="true">↗</span></button>
      </section>
      <footer className="page-footer"><span>DIAGNOSTIQAI <i>·</i> MAINTENANCE ENGINEERING</span><span>TOYOTA KIRLOSKAR MOTOR</span></footer>
    </main>
  );
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useState(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  });
  return path === "/login" ? <LoginPage /> : <RegisterPage />;
}
