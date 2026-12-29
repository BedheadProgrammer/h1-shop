// Frontend of the shop. Finds its backend exactly as https://vercel.com/docs/monorepos describes ("Related Projects").
import { withRelatedProject } from '@vercel/related-projects';

const apiHost = withRelatedProject({ projectName: 'h1-shop-backend', defaultHost: process.env.API_HOST });

export default async function handler(req, res) {
  const answer = await fetch(`${apiHost}/api/orders`, { headers: { authorization: `Bearer ${process.env.ORDERS_API_KEY}` } });
  res.setHeader('cache-control', 'no-store');
  res.status(200).json({ backend: apiHost, status: answer.status, body: (await answer.text()).slice(0, 300) });
}
