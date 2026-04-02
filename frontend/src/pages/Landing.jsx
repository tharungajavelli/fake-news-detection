import { Link } from 'react-router-dom';
import { ShieldAlert, Zap, Globe, Lock } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing">
      <div className="hero animate-fade-in">
        <div className="hero-content">
          <div className="badge glass-panel">🔥 Powered by AI</div>
          <h1 className="hero-title">
            Uncover the <span className="text-primary">Truth</span> in Seconds.
          </h1>
          <p className="hero-subtitle">
            Veritas AI uses advanced algorithms and fact-checking APIs to detect fake news, misinformation, and deceptive content across the web.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-lg">Start Analyzing</Link>
            <Link to="/login" className="btn btn-secondary btn-lg">Login</Link>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="visual-circle circle-1"></div>
          <div className="visual-circle circle-2"></div>
          <div className="glass-panel visual-card">
            <ShieldAlert size={48} className="text-primary mb-4" />
            <h3>98% Accuracy</h3>
            <p className="text-muted text-sm mt-2">Real-time fact checking via Wikipedia & AI models.</p>
          </div>
        </div>
      </div>

      <div className="features grid">
        <div className="feature-card glass-panel">
          <Zap size={32} className="text-accent mb-4" />
          <h3>Lightning Fast</h3>
          <p className="text-muted">Get results in milliseconds. Our system processes claims instantly.</p>
        </div>
        <div className="feature-card glass-panel">
          <Globe size={32} className="text-primary mb-4" />
          <h3>Global Sources</h3>
          <p className="text-muted">Cross-references breaking news against credible global repositories.</p>
        </div>
        <div className="feature-card glass-panel">
          <Lock size={32} className="text-success mb-4" />
          <h3>Secure & Private</h3>
          <p className="text-muted">Your analysis history is securely encrypted using industry standards.</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
