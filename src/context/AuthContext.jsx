import { createContext, useContext, useMemo, useState } from 'react';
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
          error: 'Invalid username or password. Use one of the demo accounts listed on this page.',
        };
      }

      const token = createSimulatedJwt(matched, {
        expiresInHours: rememberMe ? 168 : 2,
      });
      const decoded = decodeSimulatedJwt(token);
      const storageType = rememberMe ? 'localStorage' : 'sessionStorage';

      try {
        localStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(TOKEN_KEY);
        if (rememberMe) {
          localStorage.setItem(TOKEN_KEY, token);
          localStorage.setItem(REMEMBERED_USER_KEY, matched.username);
          setRememberedUsername(matched.username);
        } else {
          sessionStorage.setItem(TOKEN_KEY, token);
          localStorage.removeItem(REMEMBERED_USER_KEY);
          setRememberedUsername('');
        }
      } catch {
        // ignore storage errors
      }

      setSession({
        token,
        user: decoded.payload,
        storageType,
      });

      return { ok: true, user: decoded.payload };
    };

    const logout = () => {
      try {
        localStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(TOKEN_KEY);
      } catch {
        // ignore storage errors
      }
      setSession({ token: null, user: null, storageType: null });
    };

    return {
      token: session.token,
      user: session.user,
      storageType: session.storageType,
      rememberedUsername,
      isAuthenticated: Boolean(session.token && session.user),
      decodedToken: session.token ? decodeSimulatedJwt(session.token) : null,
      login,
      logout,
    };
  }, [session, rememberedUsername]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
