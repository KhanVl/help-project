export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const { amount, method } = req.body || {};
  if (!amount || typeof amount !== 'number' || amount < 1) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Invalid amount' }));
    return;
  }

  // TODO: Replace this demo redirect with real provider integration (Stripe / ЮKassa / etc.)
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const base = `${proto}://${host}`;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({
    url: `${base}/success.html?amount=${encodeURIComponent(amount)}&method=${encodeURIComponent(method || '')}`
  }));
}
