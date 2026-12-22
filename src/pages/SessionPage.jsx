import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function formatUnix(unixSec) {
  if (!unixSec) return '—';
  return new Date(unixSec * 1000).toLocaleString();
}

function SessionPage() {
  const { token, decodedToken, storageType, user, logout } = useAuth();
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>JWT Session Inspector</h1>
          <p className="page-subtitle">
            Client-side simulated token details for the active authenticated
            session.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-danger-ghost"
          onClick={handleLogout}
        >
          Sign Out
        </button>
      </div>

      <section className="kpi-grid jwt-kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Signed In As</span>
          <strong className="kpi-value kpi-value-sm">{user?.name}</strong>
          <span className="kpi-note">@{user?.username} &middot; {user?.role}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Storage Mode</span>
          <strong className="kpi-value kpi-value-sm">{storageType}</strong>
          <span className="kpi-note">
            {storageType === 'localStorage'
              ? 'Remember User enabled'
              : 'Session-only login'}
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Expires At</span>
          <strong className="kpi-value kpi-value-sm">
            {formatUnix(decodedToken?.payload?.exp)}
          </strong>
          <span className="kpi-note">Issued {formatUnix(decodedToken?.payload?.iat)}</span>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Raw Simulated JWT Token</h2>
          <button type="button" className="btn btn-sm btn-secondary" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy Token'}
          </button>
        </div>
        <pre className="jwt-raw">{token}</pre>
        <p className="jwt-disclaimer">
          Note: This token is generated and decoded client-side in{' '}
          <code>src/utils/jwt.js</code> strictly to simulate a JWT auth workflow.
          It is not cryptographically signed by a backend server.
        </p>
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <h2>Decoded Header</h2>
          <pre className="jwt-json">
            {JSON.stringify(decodedToken?.header || {}, null, 2)}
          </pre>
        </section>

        <section className="panel">
          <h2>Decoded Payload</h2>
          <pre className="jwt-json">
            {JSON.stringify(decodedToken?.payload || {}, null, 2)}
          </pre>
        </section>
      </div>
    </div>
  );
}

export default SessionPage;
