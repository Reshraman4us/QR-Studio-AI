"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type SubscriptionTier = 'free' | 'silver' | 'gold' | 'vip';

interface User {
  id: string;
  name: string;
  email: string;
  tier: SubscriptionTier;
  scans: number;
  credits: number;
  streak: number;
}

interface AppContextType {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>({
    id: 'user_123',
    name: 'Alex Rivera',
    email: 'alex@example.com',
    tier: 'free',
    scans: 1240,
    credits: 50,
    streak: 5,
  });

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      localStorage.setItem('darkMode', String(newMode));
      return newMode;
    });
  };

  return (
    <AppContext.Provider value={{ user, setUser, isDarkMode, toggleDarkMode }}>
      <div className={isDarkMode ? 'dark' : ''}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
