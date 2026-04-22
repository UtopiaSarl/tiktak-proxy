export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname.replace('/api/proxy', '') + url.search;
  const targetUrl = https://api.tiktakpro.com;
  
  const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  if (req.headers.authorization) headers['Authorization'] = req.headers.authorization;
  
  const response = await fetch(targetUrl, {
    method: req.method,
    headers: headers,
    body: ['GET', 'HEAD'].includes(req.method) ? null : JSON.stringify(req.body),
  });
  
  const data = await response.text();
  res.status(response.status).send(data);
}
