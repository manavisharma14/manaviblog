// src/pages/Callback.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Callback() {
  const navigate = useNavigate();

  useEffect(() => {
    const url  = new URL(window.location.href);
    const code = url.searchParams.get("code");
    const verifier = sessionStorage.getItem("pkce_verifier");

    async function exchange() {
      try {
        const body = new URLSearchParams({
          client_id: import.meta.env.VITE_SPOTIFY_CLIENT_ID,
          grant_type: "authorization_code",
          code,
          redirect_uri: import.meta.env.VITE_SPOTIFY_REDIRECT_URI,
          code_verifier: verifier,
        });

        const r = await fetch("http://127.0.0.1:3001/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });

        if (!r.ok) throw new Error(`Token fetch failed: ${r.status}`);
        const data = await r.json();

        console.log("Access-token ⇢", data.access_token);   // <-- SEE IT HERE
        sessionStorage.setItem("spotify_token", data.access_token);
        navigate("/");                 // go back to Home (or /dashboard)
      } catch (err) {
        console.error(err);
      }
    }

    if (code && verifier) exchange();
  }, [navigate]);

  return (
    <p className="text-center mt-24 text-lg font-medium">
      Connecting to Spotify…
    </p>
  );
}
