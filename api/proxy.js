export default async function handler(req, res) {
  const { q, offset = '0' } = req.query;

  if (!q || !q.trim()) {
    return res.status(400).json({ error: 'Missing search query parameter (q)' });
  }

  // השאר כאן את הכתובת המלאה של ה-API שלך (כולל /api/search)
  const TARGET_API_URL = 'https://sandstorm-search-server-side-search-api.vercel.app/';
  const apiKey = process.env.API_SECRET_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API_SECRET_KEY is not configured' });
  }

  try {
    const targetUrl = new URL(TARGET_API_URL);
    targetUrl.searchParams.set('key', apiKey);
    targetUrl.searchParams.set('q', q);
    targetUrl.searchParams.set('offset', offset);

    const response = await fetch(targetUrl.toString());
    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Proxy error: ' + error.message });
  }
}
