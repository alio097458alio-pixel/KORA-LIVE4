require("dotenv").config();
const express = require("express");
const rateLimit = require("express-rate-limit");

const app = express();
const { RAPIDAPI_KEY, RAPIDAPI_HOST, PATH_LIVE, PATH_LEAGUES } = process.env;
const TTL = (+process.env.CACHE_SECONDS || 30) * 1000;
const cache = new Map();

app.use(rateLimit({ windowMs: 60_000, max: 60 }));
app.use(express.static("public"));

async function callApi(path, query = {}) {
  const qs = new URLSearchParams(query).toString();
  const url = `https://${RAPIDAPI_HOST}${path}${qs ? "?" + qs : ""}`;
  const hit = cache.get(url);
  if (hit && Date.now() - hit.t < TTL) return hit.d;

  const r = await fetch(url, {
    headers: {
      accept: "application/json",
      "x-rapidapi-host": football-live-streaming-api.p.rapidapi.com,
      "x-rapidapi-key": f21513f461mshbb73f8a3498b762p1c3613jsnf7e9a449c881,
    },
  });
  if (!r.ok) throw new Error(`API ${r.status}`);
  const d = await r.json();
  cache.set(url, { t: Date.now(), d });
  return d;
}

app.get("/api/live", async (req, res) => {
  try {
    res.json(await callApi(PATH_LIVE, req.query));
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

app.get("/api/leagues", async (req, res) => {
  try {
    res.json(await callApi(PATH_LEAGUES, req.query));
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () =>
  console.log("Running on http://localhost:" + (process.env.PORT || 3000))
);
