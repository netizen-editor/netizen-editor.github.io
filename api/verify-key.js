export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    const code = (req.body?.code || req.query?.code || '').toString().trim();
    const linkCode = (req.body?.linkCode || req.query?.linkCode || '').toString().trim();

    const params = new URLSearchParams();
    if (code) params.set('code', code);
    if (linkCode) params.set('linkCode', linkCode);

    const upstreamUrl = `http://ngdachao.tekcities.com/key/netizen.php?${params.toString()}`;
    const response = await fetch(upstreamUrl, {
      method: req.method === 'POST' ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: req.method === 'POST' ? JSON.stringify({ code, linkCode }) : undefined,
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(502).json({
      valid: false,
      reason: 'vercel_proxy_error',
      message: 'Lỗi kết nối tới máy chủ key: ' + err.message,
    });
  }
}
