export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const path = req.query.path;
  if (!path || !path.startsWith('/rest/client/')) {
    return res.status(400).json({ error: 'Paramètre path invalide' });
  }
  const sources = [
    'https://online.turfinfo.api.pmu.fr',
    'https://offline.turfinfo.api.pmu.fr'
  ];
  let lastError = 'Erreur inconnue';
  for (const base of sources) {
    try {
      const r = await fetch(base + path, { headers: { 'Accept': 'application/json' } });
      if (r.ok) {
        const data = await r.json();
        return res.status(200).json(data);
      }
      lastError = 'HTTP ' + r.status + ' sur ' + base;
    } catch (e) {
      lastError = e.message;
    }
  }
  return res.status(502).json({ error: lastError });
}
