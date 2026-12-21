import { useState, useEffect } from "react";

const GitHubSearch = () => {
  const [username, setUsername] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!searchTerm) return;

    const fetchGitHubUser = async () => {
      setLoading(true);
      setError(null);
      setUserData(null);

      try {
        const apiUrl = new URL("https://api.github.com");
        apiUrl.pathname = `/users/${searchTerm.trim()}`;

        const response = await fetch(apiUrl.toString());

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();
        setUserData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubUser();
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (username.trim() !== "") {
      setSearchTerm(username);
    }
  };

  return (
    <div>
      <h1>GitHub User Search</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div>
          <h2>{userData.name || userData.login}</h2>
          <img
            src={userData.avatar_url}
            alt={userData.login}
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
            }}
          />
          <p>Location: {userData.location || "N/A"}</p>
          <p>Public Repos: {userData.public_repos}</p>
        </div>
      )}
    </div>
  );
};

export default GitHubSearch;
