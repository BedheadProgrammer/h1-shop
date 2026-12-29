// Frontend of the shop. It finds its backend and gets through the backend's Deployment Protection exactly as Vercel documents it:
//   https://vercel.com/docs/monorepos                       "Related Projects"  -> withRelatedProject()
//   https://vercel.com/docs/deployment-protection/...       "Trusted Sources"   -> x-vercel-trusted-oidc-idp-token
import { withRelatedProject } from '@vercel/related-projects';
import { getVercelOidcToken } from '@vercel/oidc';

const apiHost = withRelatedProject({ projectName: 'h1-shop-backend', defaultHost: process.env.API_HOST });

export default async function handler(req, res) {
  const answer = await fetch(`${apiHost}/api/orders`, {
    headers: { authorization: `Bearer ${process.env.ORDERS_API_KEY}`, 'x-vercel-trusted-oidc-idp-token': await getVercelOidcToken() },
  });
  res.setHeader('cache-control', 'no-store');
  res.status(200).json({ backend: apiHost, status: answer.status, body: (await answer.text()).slice(0, 300) });
}
