 // src/pages/Home.jsx
import LoginButton from "../components/LoginButton";

function Home() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <LoginButton />
    </div>
  );
}

export default Home;   // ← this line is essential
