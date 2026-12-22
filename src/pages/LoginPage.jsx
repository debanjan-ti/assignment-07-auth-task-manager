import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { DEMO_ACCOUNTS, useAuth } from '../context/AuthContext.jsx';
import { evaluatePasswordStrength } from '../utils/jwt.js';

function LoginPage() {
  const { isAuthenticated, rememberedUsername, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const [username, setUsername] = useState(rememberedUsername || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedUsername));
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [authError, setAuthError] = useState('');

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const strength = evaluatePasswordStrength(password);

  const handleFillDemo = (account) => {
    setUsername(account.username);
    setPassword(account.password);
    setFieldErrors({});
    setAuthError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = {};
    if (!username.trim()) {
      errors.username = 'Username is required.';
    }
    if (!password) {
      errors.password = 'Password is required.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setAuthError('');
      return;
    }

    const result = login({ username, password, rememberMe });
    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="auth-shell">
      <section className="auth-brand-panel">
        <div className="auth-brand-top">
          <div className="brand-badge brand-badge-lg" aria-hidden="true">TF</div>
          <div>
            <p className="auth-brand-name">TaskFlow</p>
            <p className="auth-brand-tag">Secured Task Workspace</p>
          </div>
        </div>

        <div className="auth-brand-copy">
          <h1>Sign in to access your protected dashboard.</h1>
          <p>
            Built on top of the Assignment 6 React Router task manager with
            simulated JWT sessions, persistent <em>Remember User</em> storage,
            and live password strength validation.
          </p>

          <ul className="auth-feature-list">
            <li>Protected dashboard &amp; nested task routes</li>
            <li>Base64URL simulated JWT token &amp; expiry inspector</li>
            <li>Persistent localStorage vs sessionStorage login modes</li>
          </ul>
        </div>

        <div className="demo-accounts-box">
          <p className="demo-box-title">Pre-set Demo Accounts</p>
          <div className="demo-list">
            {DEMO_ACCOUNTS.map((account) => (
              <div key={account.id} className="demo-item">
                <div>
                  <p className="demo-cred">
                    <strong>{account.username}</strong> &middot;{' '}
                    <code>{account.password}</code>
                  </p>
                  <p className="demo-role">{account.name} ({account.role})</p>
                </div>
                <button
                  type="button"
                  className="btn-fill-demo"
                  onClick={() => handleFillDemo(account)}
                >
                  Use
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="auth-form-panel">
        <form className="auth-card" onSubmit={handleSubmit} noValidate>
          <div className="auth-card-head">
            <h2>Welcome back</h2>
            <p>Enter your credentials to continue.</p>
          </div>

          {redirectTo !== '/' && (
            <p className="auth-redirect-note">
              Sign in required to view <code>{redirectTo}</code>.
            </p>
          )}

          {authError && (
            <div className="alert-error" role="alert">
              {authError}
            </div>
          )}

          <div className="form-field">
            <label htmlFor="login-username">Username *</label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.username)}
              aria-describedby={fieldErrors.username ? 'err-login-user' : undefined}
              placeholder="Enter username (e.g. debanjan)"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (fieldErrors.username) {
                  setFieldErrors((prev) => ({ ...prev, username: '' }));
                }
                if (authError) setAuthError('');
              }}
              className={fieldErrors.username ? 'input-invalid' : ''}
            />
            {fieldErrors.username && (
              <span id="err-login-user" className="error-text" role="alert">
                {fieldErrors.username}
              </span>
            )}
          </div>

          <div className="form-field">
            <div className="password-label-row">
              <label htmlFor="login-password">Password *</label>
              <button
                type="button"
                className="toggle-pw-btn"
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? 'err-login-pw' : undefined}
              placeholder="Enter password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: '' }));
                }
                if (authError) setAuthError('');
              }}
              className={fieldErrors.password ? 'input-invalid' : ''}
            />
            {fieldErrors.password && (
              <span id="err-login-pw" className="error-text" role="alert">
                {fieldErrors.password}
              </span>
            )}

            <div className="strength-box">
              <div className="strength-header" aria-live="polite">
                <span>Password strength</span>
                <strong className={`strength-text-${strength.tone}`}>
                  {strength.label}
                </strong>
              </div>
              <div className="strength-track" aria-hidden="true">
                <div
                  className={`strength-fill strength-bg-${strength.tone}`}
                  style={{ width: `${strength.percent}%` }}
                />
              </div>
              <ul className="strength-rules">
                {strength.rules.map((rule) => (
                  <li
                    key={rule.id}
                    className={rule.met ? 'rule-met' : 'rule-pending'}
                  >
                    <span aria-hidden="true">{rule.met ? '✓' : '○'}</span>{' '}
                    <span className="sr-only">{rule.met ? 'Met:' : 'Missing:'} </span>
                    {rule.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <label className="remember-row">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>
              Remember me <small>(persists token in localStorage for 7 days)</small>
            </span>
          </label>

          <button type="submit" className="btn btn-primary btn-full btn-lg">
            Sign In
          </button>

          <p className="auth-footnote">
            Simulated client-side authentication for academic demonstration only.
          </p>
        </form>
      </section>
    </div>
  );
}

export default LoginPage;
