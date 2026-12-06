import crypto from 'node:crypto';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') return res.status(405).send(JSON.stringify({ error: 'Method not allowed' }));

  const expectedHash = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedHash || !/^[a-f0-9]{64}$/i.test(expectedHash)) {
    return res.status(503).send(JSON.stringify({ error: 'Admin password hash is not configured' }));
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!password || password.length > 1024) return res.status(401).send(JSON.stringify({ error: 'Invalid credentials' }));

  const suppliedHash = crypto.createHash('sha256').update(password, 'utf8').digest();
  const expected = Buffer.from(expectedHash, 'hex');
  const valid = suppliedHash.length === expected.length && crypto.timingSafeEqual(suppliedHash, expected);
  return res.status(valid ? 200 : 401).send(JSON.stringify(valid ? { ok: true } : { error: 'Invalid credentials' }));
}
