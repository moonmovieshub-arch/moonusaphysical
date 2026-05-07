// api/index.js
export default async function handler(req, res) {
    const { searchParams } = new URL(req.url, `http://${req.headers.host}`);
    const token = searchParams.get("token");
    const tpl = searchParams.get("tpl") || "1";

    if (!token) {
        return res.status(400).json({ error: "Token required" });
    }

    const targetUrl = `https://topsms888.com/api/sms/recordText?token=${token}&tpl=${tpl}`;

    try {
        const response = await fetch(targetUrl, {
            method: "GET",
            headers: {
                "User-Agent": req.headers["user-agent"] || "Vercel-Edge",
                "Accept": req.headers["accept"] || "*/*"
            }
        });

        const data = await response.text();
        
        res.status(response.status);
        res.setHeader("Content-Type", response.headers.get("content-type") || "text/plain");
        res.send(data);
        
    } catch (error) {
        res.status(500).json({ error: "Proxy failed", details: error.message });
    }
}
