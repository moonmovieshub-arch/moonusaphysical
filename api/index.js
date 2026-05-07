export default async function handler(req, res) {
  const token = req.query?.token || req.url?.split('token=')[1]?.split('&')[0];
  const tpl = req.query?.tpl || '1';
  
  const target = `https://topsms888.com/api/sms/recordText?token=${token}&tpl=${tpl}`;
  
  const response = await fetch(target);
  const data = await response.text();
  
  res.setHeader('Content-Type', 'text/plain');
  res.send(data);
}
