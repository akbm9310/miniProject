import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import UserCard from "./UserCard";
import SearchBar from "./SearchBar";

function App() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchUser = async (username) => {
    setLoading(true);
    setError(null);
    setUserData(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);

      if (!response.ok) {
        throw new Error("User not found!");
      }
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen py-10 px-4 bg-gray-900">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-3xl font-extrabold text-amber-50 mb-6">
          GitHub Finder
        </h1>
        <SearchBar onSearch={fetchUser} />
        {loading && (
          <p className="text-lg text-white font-semibold">Searching...</p>
        )}
        {error && (
          <div className="p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg">
            {error}
          </div>
        )}
        {userData && <UserCard user={userData} />}
      </div>
    </div>
  );
}

export default App;
