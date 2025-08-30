function UserCard({ user }) {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #333",
        borderRadius: "12px",
        display: "inline-block",
        background: "#1e1e1e",
        color: "white",
      }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        style={{ width: "150px", borderRadius: "50%" }}
      />
      <h2 style={{ margin: "10px 0", color: "#00adb5" }}>{user.name || user.login}</h2>
      <p>{user.bio || "No bio available"}</p>
      <p>📌 Followers: {user.followers} | Following: {user.following}</p>
      <p>📦 Public Repos: {user.public_repos}</p>
      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "inline-block",
          marginTop: "10px",
          padding: "8px 12px",
          background: "#00adb5",
          color: "white",
          borderRadius: "6px",
          textDecoration: "none",
        }}
      >
        View Profile
      </a>
    </div>
  );
}

export default UserCard;
