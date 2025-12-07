import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, StoredUser, AuthContextType } from '../interfaces/IUser';
import { hashPassword, verifyPassword } from '../utils/crypto';
import { UserStorage } from '../services/userStorage';

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = UserStorage.getCurrentUser();
    if (storedUser) {
      const { password: _p, ...userWithoutPassword } = storedUser;
      void _p;
      setUser(userWithoutPassword);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const foundUser = UserStorage.findByEmail(email);
    
    if (foundUser) {
      const isPasswordValid = await verifyPassword(password, foundUser.password);
      
      if (isPasswordValid) {
        const { password: _p, ...userWithoutPassword } = foundUser;
        void _p;
        setUser(userWithoutPassword);
        UserStorage.setCurrentUser(userWithoutPassword);
        return true;
      }
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Check if user already exists
    if (UserStorage.exists(email)) {
      return false;
    }

    // Hash password before storing
    const hashedPassword = await hashPassword(password);

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password: hashedPassword,
    };

    UserStorage.add(newUser);
    
    const { password: _pw, ...userWithoutPassword } = newUser;
    void _pw;
    setUser(userWithoutPassword);
    UserStorage.setCurrentUser(userWithoutPassword);
    return true;
  };

  const logout = () => {
    setUser(null);
    UserStorage.clearCurrentUser();
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
