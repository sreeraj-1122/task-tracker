import useAuth from "../../hooks/useAuth";

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="dashboard-header">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back, {user?.name || "User"}</p>
      </div>

      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
};

export default Header;
