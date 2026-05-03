const BASE = "http://localhost:5000/api";

const req = async (url, options = {}) => {
  const res = await fetch(BASE + url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const api = {
  register: (body) => req("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login:    (body) => req("/auth/login",    { method: "POST", body: JSON.stringify(body) }),
  getUsers: (token) => req("/auth/users", { headers: { Authorization: `Bearer ${token}` } }),
};
