import {createContext, ReactNode, useContext, useState} from 'react';
import {MD3LightTheme, MD3Theme} from 'react-native-paper';
import {generalStorage} from '../storage/mmkv/general';

type ThemeContextProps = {
  theme: MD3Theme;
  setTheme: React.Dispatch<React.SetStateAction<MD3Theme>>;
};

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

const initialTheme: MD3Theme = {
  ...MD3LightTheme,

  // Specify a custom property in nested object
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0000ff',
  },
};

type ThemeProviderProps = {
  children: ReactNode;
};

export default function ThemeProvider({children}: ThemeProviderProps) {
  const storedTheme = generalStorage.getString('theme');
  const setupTheme = storedTheme ? JSON.parse(storedTheme) : initialTheme;
  const [theme, setTheme] = useState(setupTheme);

  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext should be used inside ThemeProvider');
  }

  return context;
}
