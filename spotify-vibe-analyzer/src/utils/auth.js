import { generatePKCE } from './pkce';

export async function buildLoginUrl() {
  const clientId   = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
  const redirect   = import.meta.env.VITE_SPOTIFY_REDIRECT_URI;
  const scopes     = [
    'user-top-read',
    'user-read-email',
    'playlist-modify-private',
  ];

  // 1) create PKCE pair
  const { codeVerifier, codeChallenge } = await generatePKCE();
  sessionStorage.setItem('pkce_verifier', codeVerifier);

  // 2) build URL
  const qs = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: redirect,
    scope: scopes.join(' '),
    code_challenge_method: 'S256',
    code_challenge: codeChallenge,
  });

  return `https://accounts.spotify.com/authorize?${qs.toString()}`;
}
