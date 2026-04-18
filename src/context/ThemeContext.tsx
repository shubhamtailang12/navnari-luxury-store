
import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeSettings } from '../types';

interface ThemeContextType {
  settings: ThemeSettings;
  updateSettings: (newSettings: ThemeSettings) => void;
}

const defaultSettings: ThemeSettings = {
  primaryColor: '#db2777', // pink-600
  accentColor: '#9d174d', // pink-800
  backgroundColor: '#fffafb', // soft blush off-white
  headingFont: 'Playfair Display, serif',
  bodyFont: 'Montserrat, sans-serif',
  logo: 'Navnari',
  logoImageUrl: '', // Default to empty
  favicon: 'https://cdn-icons-png.flaticon.com/512/3050/3050214.png',
  brandName: 'Navnari'
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<ThemeSettings>(() => {
    const saved = localStorage.getItem('navnari-theme');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('navnari-theme', JSON.stringify(settings));
    // Apply fonts and colors to root
    document.documentElement.style.setProperty('--primary-color', settings.primaryColor);
    document.documentElement.style.setProperty('--accent-color', settings.accentColor);
    document.documentElement.style.setProperty('--bg-color', settings.backgroundColor);
  }, [settings]);

  const updateSettings = (newSettings: ThemeSettings) => {
    setSettings(newSettings);
  };

  return (
    <ThemeContext.Provider value={{ settings, updateSettings }}>
      <div style={{ 
        fontFamily: settings.bodyFont,
        backgroundColor: settings.backgroundColor,
        minHeight: '100vh'
      }}>
        <style>
          {`
            h1, h2, h3, h4, h5, h6 { font-family: ${settings.headingFont} !important; }
            .bg-primary { background-color: var(--primary-color); }
            .text-primary { color: var(--primary-color); }
            .border-primary { border-color: var(--primary-color); }
          `}
        </style>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
