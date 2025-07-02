import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app  = express();
app.use(express.urlencoded({ extended: true }));   // to parse form body

app.post("/token", async (req, res) => {
    console.log("↘️  /token hit");          // log
    const bodyString = new URLSearchParams(req.body).toString();
    console.log("▶️  Forwarding to Spotify:", bodyString);
  
    try {
      const r = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: bodyString,
      });
  
      const json = await r.json();
      console.log("⬅️  Spotify replied:", json);
  
      res.json(json);
    } catch (e) {
      console.error("Proxy error:", e);
      res.status(500).json({ error: "proxy_failed" });
    }
  });
  

app.listen(3001, () => console.log("Proxy listening on :3001"));
