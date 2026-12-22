import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createSimulatedJwt,
  decodeSimulatedJwt,
  isTokenValid,
} from '../utils/jwt.js';

const AuthContext = createContext(null);

const TOKEN_KEY = 'taskflow_auth_jwt_v1';
const REMEMBERED_USER_KEY = 'taskflow_remembered_username_v1';

// Pre-set demo credentials for client-side coursework simulation.
export const DEMO_ACCOUNTS = [
  {
    id: 'USR-001',
    username: 'debanjan',
    password: 'TaskFlow@2026',
    name: 'Debanjan Das',
    role: 'Student Admin',
  },
  {
    id: 'USR-002',
    username: 'reviewer',
    password: 'Demo#2026',
    name: 'Guest Reviewer',
    role: 'Reviewer',
  },
];

function readInitialSession() {
  try {
    const localToken = localStorage.getItem(TOKEN_KEY);
    if (localToken && isTokenValid(localToken)) {
      const decoded = decodeSimulatedJwt(localToken);
      return {
        token: localToken,
        user: decoded.payload,
        storageType: 'localStorage',
      };
    }
    if (localToken) {
      localStorage.removeItem(TOKEN_KEY);
    }

    const sessionToken = sessionStorage.getItem(TOKEN_KEY);
    if (sessionToken && isTokenValid(sessionToken)) {
      const decoded = decodeSimulatedJwt(sessionToken);
      return {
        token: sessionToken,
        user: decoded.payload,
        storageType: 'sessionStorage',
      };
    }
    if (sessionToken) {
      sessionStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
  return { token: null, user: null, storageType: null };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readInitialSession);
  const [rememberedUsername, setRememberedUsername] = useState(() => {
    try {
      return localStorage.getItem(REMEMBERED_USER_KEY) || '';
    } catch {
      return '';
    }
  });

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore storage errors
    }
    setSession({ token: null, user: null, storageType: null });
  }, []);

  // Actively expire session when the JWT exp timestamp passes or tab regains focus
  useEffect(() => {
    if (!session.token) return undefined;

    const verify = () => {
      if (!isTokenValid(session.token)) {
        logout();
      }
    };

    const decoded = decodeSimulatedJwt(session.token);
    const msLeft = decoded?.payload?.exp
      ? Math.max(0, decoded.payload.exp * 1000 - Date.now())
      : 0;
    const cappedDelay = Math.min(msLeft, 2147483000);
    const timer = setTimeout(verify, cappedDelay);

    document.addEventListener('visibilitychange', verify);
    window.addEventListener('focus', verify);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', verify);
      window.removeEventListener('focus', verify);
    };
  }, [session.token, logout]);

  const value = useMemo(() => {
    const login = ({ username, password, rememberMe }) => {
      const cleanUser = username.trim().toLowerCase();
      const matched = DEMO_ACCOUNTS.find(
        (account) =>
          account.username.toLowerCase() === cleanUser &&
          account.password === password
      );

      if (!matched) {
        return {
          ok: false,
          error:
            'Invalid username or password. Use one of the demo accounts listed on this page.',
        };
      }

      const token = createSimulatedJwt(matched, {
        expiresInHours: rememberMe ? 168 : 2,
      });
      const decoded = decodeSimulatedJwt(token);
      let storageType = 'memory';

      try {
        localStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(TOKEN_KEY);
        if (rememberMe) {
          localStorage.setItem(TOKEN_KEY, token);
          localStorage.setItem(REMEMBERED_USER_KEY, matched.username);
          setRememberedUsername(matched.username);
          storageType = 'localStorage';
        } else {
          sessionStorage.setItem(TOKEN_KEY, token);
          localStorage.removeItem(REMEMBERED_USER_KEY);
          setRememberedUsername('');
          storageType = 'sessionStorage';
        }
      } catch {
        storageType = 'memory';
      }

      setSession({
        token,
        user: decoded.payload,
        storageType,
      });

      return { ok: true, user: decoded.payload };
    };

    const validNow = Boolean(session.token && session.user && isTokenValid(session.token));

    return {
      token: validNow ? session.token : null,
      user: validNow ? session.user : null,
      storageType: validNow ? session.storageType : null,
      rememberedUsername,
      isAuthenticated: validNow,
      decodedToken: validNow ? decodeSimulatedJwt(session.token) : null,
      login,
      logout,
    };
  }, [session, rememberedUsername, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
