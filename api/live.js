export default async function handler(req, res) {
  const host = process.env.RAPIDAPI_HOST;
  const path = process.env.PATH_LIVE || "/matches/live";
  try {
    const r = await fetch(`https://${host}${path}`, {
      headers: {
        accept: "application/json",
        "x-rapidapi-host": football-live-streaming-api.p.rapidapi.com,
        "x-rapidapi-key": process.env.f21513f461mshbb73f8a3498b762p1c3613jsnf7e9a449c881,
      },
    });
    const data = await r.json();
    res.setHeader("Cache-Control", "s-maxage=30");
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
