// Backend of the shop. Only the frontend may read orders: it authenticates with a shared API key.
export default function handler(req, res) {
  if (req.headers.authorization !== `Bearer ${process.env.ORDERS_API_KEY}`) return res.status(401).json({ error: 'unauthorized' });
  res.json({ orders: [{ id: 1001, customer: 'Ada', total: '49.00' }, { id: 1002, customer: 'Grace', total: '120.00' }] });
}
