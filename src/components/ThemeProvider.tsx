"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Theme } from '@/types/event';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  togglePrimaryColor: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>({
    primary: 'yellow',
    mode: 'light'
  });

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('calendar-theme');
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme));
    }
  }, []);

  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('calendar-theme', JSON.stringify(theme));
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme.primary);
    document.documentElement.setAttribute('data-mode', theme.mode);
  }, [theme]);

  const togglePrimaryColor = () => {
    setTheme(prev => ({
      ...prev,
      primary: prev.primary === 'yellow' ? 'blue' : 'yellow'
    }));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, togglePrimaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
