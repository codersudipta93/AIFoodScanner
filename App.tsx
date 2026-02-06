import React, { useEffect } from 'react';
import './src/utils/i18n';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/constants/ThemeProvider';
import { loadLanguage } from './src/utils/language';

export default function App() {
  useEffect(() => {
    loadLanguage();
  }, []);

  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
