export default async function handler(req, res) {
  const host = process.env.RAPIDAPI_HOST;
  const path = process.env.PATH_LIVE || "/matches/live";
  try {
    const r = await fetch(`https://${host}${path}`, {
      headers: {
        accept: "application/json",
        "x-rapidapi-host": host,
        "x-rapidapi-key": process.env.RAPIDAPI_KEY,
      },
    });
    const data = await r.json();
    res.setHeader("Cache-Control", "s-maxage=30");
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
