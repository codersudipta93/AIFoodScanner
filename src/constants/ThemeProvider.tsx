
// ========= LOCK TO DARK THEME ONLY ==========

// import React, { createContext, useContext, useState, ReactNode } from 'react';
// import { theme } from './index';

// export type ThemeMode = 'dark';

// interface ThemeContextType {
//   themeMode: ThemeMode;
//   toggleTheme: () => void;
//   setThemeMode: (mode: ThemeMode) => void;
//   isDark: boolean;
//   colors: typeof theme.colors & typeof theme.dark;
//   sizes: typeof theme.sizes;
//   fonts: typeof theme.fonts;
//   shadow: typeof theme.shadow;
// }

// const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// interface ThemeProviderProps {
//   children: ReactNode;
// }

// export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
//   const [themeMode] = useState<ThemeMode>('dark'); // locked to dark

//   const currentTheme = {
//     colors: {
//       ...theme.colors,
//       ...theme.dark,
//     },
//     sizes: theme.sizes,
//     fonts: theme.fonts,
//     shadow: theme.shadow,
//   };

//   const value: ThemeContextType = {
//     themeMode: 'dark',
//     toggleTheme: () => {},
//     setThemeMode: () => {},
//     isDark: true,
//     ...currentTheme,
//   };

//   return (
//     <ThemeContext.Provider value={value}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };


// ========= USE system theme only (no manual toggle) ==========

// import React, { createContext, useContext, ReactNode } from 'react';
// import { useColorScheme } from 'react-native';
// import { theme } from './index';

// export type ThemeMode = 'light' | 'dark';

// interface ThemeContextType {
//   themeMode: ThemeMode;
//   isDark: boolean;
//   colors: typeof theme.colors & typeof theme.dark;
//   sizes: typeof theme.sizes;
//   fonts: typeof theme.fonts;
//   shadow: typeof theme.shadow;
// }

// const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// interface ThemeProviderProps {
//   children: ReactNode;
// }

// export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
//   const systemTheme = useColorScheme();
//   const themeMode: ThemeMode = systemTheme === 'dark' ? 'dark' : 'light';
//   const isDark = themeMode === 'dark';

//   const currentTheme = {
//     colors: {
//       ...theme.colors,
//       ...(isDark ? theme.dark : theme.light),
//     },
//     sizes: theme.sizes,
//     fonts: theme.fonts,
//     shadow: theme.shadow,
//   };

//   const value: ThemeContextType = {
//     themeMode,
//     isDark,
//     ...currentTheme,
//   };

//   return (
//     <ThemeContext.Provider value={value}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within ThemeProvider');
//   }
//   return context;
// };




//========= USE system theme and allow manual toggle ==========

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { useColorScheme } from 'react-native';
import { theme } from './index';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  isDark: boolean;
  colors: typeof theme.colors & typeof theme.light;
  sizes: typeof theme.sizes;
  fonts: typeof theme.fonts;
  shadow: typeof theme.shadow;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const deviceColorScheme = useColorScheme(); // 'light' | 'dark' | null

  const [themeMode, setThemeMode] = useState<ThemeMode>(
    deviceColorScheme === 'dark' ? 'dark' : 'light'
  );

  // System theme change হলে update হবে
  useEffect(() => {
    if (deviceColorScheme === 'dark' || deviceColorScheme === 'light') {
      setThemeMode(deviceColorScheme);
    }
  }, [deviceColorScheme]);

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const currentTheme = {
    colors: {
      ...theme.colors,
      ...(themeMode === 'dark' ? theme.dark : theme.light),
    },
    sizes: theme.sizes,
    fonts: theme.fonts,
    shadow: theme.shadow,
  };

  const value: ThemeContextType = {
    themeMode,
    toggleTheme,
    setThemeMode,
    isDark: themeMode === 'dark',
    ...currentTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
