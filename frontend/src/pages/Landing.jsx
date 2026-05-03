import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="landing">
      <div className="landing-noise" />
      <div className="landing-glow glow-1" />
      <div className="landing-glow glow-2" />
      <div className="landing-card">
        <div className="brand-mark">⬡</div>
        <h1 className="landing-title">
          Welcome<br /><span className="title-accent">Back.</span>
        </h1>
        <p className="landing-sub">Secure authentication for modern applications.</p>
        <div className="landing-actions">
          <button className="btn btn-primary" onClick={() => navigate("/login")}>
            Sign In
            <span className="btn-arrow">→</span>
          </button>
          <button className="btn btn-ghost" onClick={() => navigate("/register")}>
            Create Account
          </button>
        </div>
        <p className="landing-hint">Admin? Use admin credentials to sign in.</p>
      </div>
    </div>
  );
}
