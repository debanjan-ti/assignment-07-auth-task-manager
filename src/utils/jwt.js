function toBase64Url(input) {
  const utf8Bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const byte of utf8Bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input) {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLength));
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

// Lightweight deterministic signature strictly for client-side JWT simulation.
function createDemoSignature(data) {
  let hash = 2166136261;
  const secretSeed = `${data}.taskflow-demo-secret`;
  for (let i = 0; i < secretSeed.length; i += 1) {
    hash ^= secretSeed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).padStart(8, '0');
  return toBase64Url(`sim-${hex}-${data.length}`);
}

export function createSimulatedJwt(user, { expiresInHours = 24 } = {}) {
  const header = { alg: 'HS256', typ: 'JWT', sim: true };
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    sub: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    iat: nowSec,
    exp: nowSec + expiresInHours * 3600,
  };

  const encodedHeader = toBase64Url(JSON.stringify(header));
  const encodedPayload = toBase64Url(JSON.stringify(payload));
  const signature = createDemoSignature(`${encodedHeader}.${encodedPayload}`);

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export function decodeSimulatedJwt(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(fromBase64Url(parts[0]));
    const payload = JSON.parse(fromBase64Url(parts[1]));
    return { header, payload, signature: parts[2] };
  } catch {
    return null;
  }
}

export function isTokenValid(token) {
  const decoded = decodeSimulatedJwt(token);
  if (!decoded || typeof decoded.payload?.exp !== 'number' || !Number.isFinite(decoded.payload.exp)) {
    return false;
  }
  const parts = token.split('.');
  const expectedSig = createDemoSignature(`${parts[0]}.${parts[1]}`);
  if (parts[2] !== expectedSig) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  return decoded.payload.exp > nowSec;
}

export function evaluatePasswordStrength(password) {
  const rules = [
    { id: 'length', label: 'At least 8 characters', met: password.length >= 8 },
    { id: 'upper', label: 'Uppercase letter (A–Z)', met: /[A-Z]/.test(password) },
    { id: 'lower', label: 'Lowercase letter (a–z)', met: /[a-z]/.test(password) },
    { id: 'number', label: 'Number (0–9)', met: /\d/.test(password) },
    {
      id: 'special',
      label: 'Special character (!@#$...)',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const score = rules.filter((rule) => rule.met).length;

  let label = 'Too weak';
  let tone = 'weak';
  if (password.length === 0) {
    label = 'Enter a password';
    tone = 'empty';
  } else if (score <= 2) {
    label = 'Weak';
    tone = 'weak';
  } else if (score === 3) {
    label = 'Fair';
    tone = 'fair';
  } else if (score === 4) {
    label = 'Good';
    tone = 'good';
  } else {
    label = 'Strong';
    tone = 'strong';
  }

  return {
    score,
    maxScore: rules.length,
    percent: password.length === 0 ? 0 : Math.round((score / rules.length) * 100),
    label,
    tone,
    rules,
  };
}
