import i18n from './i18n';
import { applyRTL } from './rtl';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const changeLanguage = async (lang: 'en' | 'bn' | 'ar') => {
  await i18n.changeLanguage(lang);
  await AsyncStorage.setItem('APP_LANG', lang);

  if (lang === 'ar') {
    applyRTL(true);
  } else {
    applyRTL(false);
  }
};

export const loadLanguage = async () => {
  const lang = await AsyncStorage.getItem('APP_LANG');
  if (lang) {
    await i18n.changeLanguage(lang as any);
    if (lang === 'ar') applyRTL(true);
  }
};
