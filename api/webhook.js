export default async function handler(req, res) {
  // TODO: Verify signature (Stripe/YooKassa/CloudPayments) and update your order state.
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ ok: true }));
}
