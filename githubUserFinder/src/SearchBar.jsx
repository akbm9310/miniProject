import { useState } from "react";
function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() !== "") {
      onSearch(username);
      setUsername("");
    }
  };
  return (
    <form onSubmit={handleSubmit} className="mb-8 flex gap-2 max-w-sm mx-auto">
      <input
        type="text"
        placeholder="Enter GitHub username..."
        className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
