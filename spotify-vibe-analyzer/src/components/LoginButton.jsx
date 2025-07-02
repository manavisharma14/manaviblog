import { buildLoginUrl } from '../utils/auth';

export default function LoginButton() {
  const handleClick = async () => {
    window.location.href = await buildLoginUrl();
  };

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
    >
      Login with Spotify
    </button>
  );
}
