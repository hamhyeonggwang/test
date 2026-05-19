export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const gasUrl = process.env.GAS_URL;

  if (!gasUrl) {
    return res.status(200).json({
      status: 'demo',
      message: 'GAS_URL is not configured. Set it in Vercel environment variables.',
    });
  }

  try {
    const response = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    const text = await response.text();

    try {
      return res.status(200).json(JSON.parse(text));
    } catch {
      return res.status(200).json({ status: 'ok', raw: text });
    }
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message || 'Save failed' });
  }
}
