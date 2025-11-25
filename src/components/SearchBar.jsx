import { useState } from "react";

function SearchBar({ onSearch }) {
  const [ip, setIp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ip.trim()) {
      onSearch(ip);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter IP address"
        value={ip}
        onChange={(e) => setIp(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
