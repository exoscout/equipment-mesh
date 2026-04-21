import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserAuth {
  id: number;
  name: string;
  block: string;
  room: string;
  trustScore: number;
  lat?: number;
  lng?: number;
}

interface AuthContextType {
  user: UserAuth | null;
  token: string | null;
  login: (token: string, user: UserAuth) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {}
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAuth | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('mesh_token');
    const savedUser = localStorage.getItem('mesh_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (newToken: string, newUser: UserAuth) => {
    localStorage.setItem('mesh_token', newToken);
    localStorage.setItem('mesh_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('mesh_token');
    localStorage.removeItem('mesh_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
