// tiny helper to build a code_verifier / code_challenge pair
function base64url(bytes) {
    return btoa(String.fromCharCode(...new Uint8Array(bytes)))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }
  
  export async function generatePKCE() {
    const array = new Uint8Array(64);
    crypto.getRandomValues(array);
    const codeVerifier  = base64url(array);
    const hash          = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(codeVerifier)
    );
    const codeChallenge = base64url(hash);
    return { codeVerifier, codeChallenge };
  }
  