import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { type User } from "../../types";
import { AuthContext } from "./authContextValue";

const USERS_KEY = "shoplite_users";
const CURRENT_USER_KEY = "shoplite_current_user";

interface StoredUser extends User {
  password: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Restore session on load
  useEffect(() => {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const getUsers = (): StoredUser[] => {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  };

  const signup = (name: string, email: string, password: string) => {
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with this email already exists." };
    }
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password, // demo only — never do this in a real app
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const session: User = { id: newUser.id, name, email };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  };

  const login = (email: string, password: string) => {
    const users = getUsers();
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );
    if (!found) return { ok: false, error: "Invalid email or password." };
    const session: User = {
      id: found.id,
      name: found.name,
      email: found.email,
    };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
