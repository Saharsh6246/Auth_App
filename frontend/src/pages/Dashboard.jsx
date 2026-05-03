import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    if (user.role === "admin") fetchUsers();
  }, [user]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const data = await api.getUsers(token);
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleLogout = () => { logout(); navigate("/"); };

  if (!user) return null;

  const isAdmin = user.role === "admin";

  return (
    <div className="dashboard">
      <div className="dash-noise" />

      <nav className="dash-nav">
        <span className="brand-mark small">⬡</span>
        <div className="nav-right">
          <span className="nav-user">{user.username}</span>
          <button className="btn-logout" onClick={handleLogout}>Sign Out</button>
        </div>
      </nav>

      <div className="dash-content">
        {/* Welcome card */}
        <div className={`welcome-card ${isAdmin ? "admin-card" : ""}`}>
          <div className="welcome-badge">{isAdmin ? "👑 Admin" : "👤 User"}</div>
          <h1 className="welcome-title">
            Hello, <span className="title-accent">{user.username}</span>
          </h1>
          <div className="profile-grid">
            <div className="profile-item">
              <span className="profile-label">Username</span>
              <span className="profile-value">{user.username}</span>
            </div>
            <div className="profile-item">
              <span className="profile-label">Email</span>
              <span className="profile-value">{user.email}</span>
            </div>
            <div className="profile-item">
              <span className="profile-label">Role</span>
              <span className={`role-badge ${isAdmin ? "role-admin" : "role-user"}`}>
                {isAdmin ? "Administrator" : "Member"}
              </span>
            </div>
          </div>
        </div>

        {/* Admin: Users Table */}
        {isAdmin && (
          <div className="admin-section">
            <div className="section-header">
              <h2 className="section-title">All Registered Users</h2>
              <button className="btn-refresh" onClick={fetchUsers}>↻ Refresh</button>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {loadingUsers ? (
              <div className="loading-row">
                {[1,2,3].map(i => <div key={i} className="skeleton-row" style={{ animationDelay: `${i*0.1}s` }} />)}
              </div>
            ) : users.length === 0 ? (
              <div className="empty-state">No users registered yet.</div>
            ) : (
              <div className="users-table-wrap">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={u._id}>
                        <td className="td-num">{i + 1}</td>
                        <td>
                          <div className="user-avatar-row">
                            <div className="avatar">{u.username[0].toUpperCase()}</div>
                            {u.username}
                          </div>
                        </td>
                        <td className="td-email">{u.email}</td>
                        <td className="td-date">
                          {new Date(u.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="table-footer">{users.length} registered user{users.length !== 1 ? "s" : ""}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
