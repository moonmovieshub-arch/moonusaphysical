export default async function handler(req, res) {
  // Token extract karo URL se
  const url = new URL(req.url, `http://${req.headers.host}`);
  const token = url.searchParams.get("token");
  const tpl = url.searchParams.get("tpl") || "1";
  
  // Target URL
  const target = `https://topsms888.com/api/sms/recordText?token=${token}&tpl=${tpl}`;
  
  // Fetch and return
  const response = await fetch(target);
  const data = await response.text();
  
  res.status(200);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send(data);
}
