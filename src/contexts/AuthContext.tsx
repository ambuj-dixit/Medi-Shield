import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '@/types';
import { mockUsers, mockCredentials } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  selectedRole: Role | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: Role) => Promise<boolean>;
  signup: (email: string, password: string, name: string, role: Role) => Promise<boolean>;
  logout: () => void;
  selectRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('mdr_user');
    const storedRole = localStorage.getItem('mdr_role');
    if (storedUser && storedRole) {
      setUser(JSON.parse(storedUser));
      setSelectedRole(storedRole as Role);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string, role: Role): Promise<boolean> => {
    // Mock authentication
    const expectedPassword = mockCredentials[email as keyof typeof mockCredentials];
    if (expectedPassword !== password) {
      return false;
    }

    const foundUser = mockUsers.find(u => u.email === email && u.role === role);
    if (!foundUser) {
      return false;
    }

    setUser(foundUser);
    setSelectedRole(role);
    setIsAuthenticated(true);
    
    // Store in localStorage
    localStorage.setItem('mdr_user', JSON.stringify(foundUser));
    localStorage.setItem('mdr_role', role);
    
    return true;
  };

  const signup = async (email: string, password: string, name: string, role: Role): Promise<boolean> => {
    // Mock signup - in real app, this would create a new user
    // For demo, only admin can create accounts
    if (user?.role !== 'admin' && role !== 'admin') {
      return false;
    }

    const newUser: User = {
      id: `U${Date.now()}`,
      email,
      role,
      name
    };

    setUser(newUser);
    setSelectedRole(role);
    setIsAuthenticated(true);
    
    localStorage.setItem('mdr_user', JSON.stringify(newUser));
    localStorage.setItem('mdr_role', role);
    
    return true;
  };

  const logout = () => {
    setUser(null);
    setSelectedRole(null);
    setIsAuthenticated(false);
    localStorage.removeItem('mdr_user');
    localStorage.removeItem('mdr_role');
  };

  const selectRole = (role: Role) => {
    setSelectedRole(role);
    localStorage.setItem('mdr_selected_role', role);
  };

  return (
    <AuthContext.Provider value={{ user, selectedRole, isAuthenticated, login, signup, logout, selectRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
