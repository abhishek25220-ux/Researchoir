
import { useState } from "react";
import { supabase } from "../supabase";
import {
  Microscope,
  Mail,
  Lock,
  ArrowRight,
  UserRound,
  GraduationCap,
} from "lucide-react";

export default function Login({ onSwitch, onGuestLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setError(error.message);
    }

    setLoading(false);
  }

  return (
    <div className="auth-page auth-page-split">
      <section className="auth-visual">
        <div className="auth-visual-brand">
          <div className="auth-brand-icon">
            <Microscope size={25} />
          </div>
          <div>Resear<span>choir</span></div>
        </div>

        <div className="auth-visual-content">
          <span className="auth-visual-eyebrow">
            YOUR PERSONAL RESEARCH NAVIGATOR
          </span>

          <h1>
            From curiosity to
            <span> contribution.</span>
          </h1>

          <p>
            Discover meaningful research directions, explore academic
            opportunities and connect with mentors who can help you grow.
          </p>

          <img
            src="/images/campus.webp"
            alt="University campus illustration"
            className="auth-campus-image"
          />

          <div className="auth-visual-note">
            <GraduationCap size={19} />
            <span>Explore. Connect. Contribute.</span>
          </div>
        </div>

        <div className="auth-visual-footer">
          RESEARCH + RESERVOIR
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-card">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon">
              <Microscope size={23} />
            </div>
            <div>Resear<span>choir</span></div>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h1>Sign in to your workspace</h1>
            <p>Continue your academic and research journey.</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <label htmlFor="login-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?
            <button type="button" onClick={onSwitch}>Create an account</button>
          </p>

          <div className="auth-divider">OR</div>

          <button
            className="auth-guest-button"
            type="button"
            onClick={onGuestLogin}
          >
            <UserRound size={19} />
            Continue as Guest
          </button>

          <p className="auth-guest-note">
            Explore the workspace without creating an account.
          </p>

          <div className="auth-bottom">
            RESEARCH + RESERVOIR · YOUR RESEARCH NAVIGATOR
          </div>
        </div>
      </section>
    </div>
  );
}
