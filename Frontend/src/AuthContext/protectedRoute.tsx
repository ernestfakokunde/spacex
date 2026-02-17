import { createContext, useContext, useState, useEffect } from "react";

interface AuthContextType{
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode})=>{
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login =()=> setIsAuthenticated(true);
  const logout =()=> setIsAuthenticated(false);
}