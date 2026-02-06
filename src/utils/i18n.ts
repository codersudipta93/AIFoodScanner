import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      scan: {
        title: 'Scan Screen',
        subtitle: 'Theme, RTL & Language supported.',
        darkMode: 'Dark Mode',
        rtlMode: 'RTL Mode',
        goToSubscription: 'Go to Subscription',
      },
    },
  },
  bn: {
    translation: {
      scan: {
        title: 'স্ক্যান স্ক্রিন',
        subtitle: 'থিম, RTL এবং ভাষা সমর্থিত।',
        darkMode: 'ডার্ক মোড',
        rtlMode: 'RTL মোড',
        goToSubscription: 'সাবস্ক্রিপশনে যান',
      },
    },
  },
  ar: {
    translation: {
      scan: {
        title: 'شاشة المسح',
        subtitle: 'دعم الوضع الداكن و RTL واللغة.',
        darkMode: 'الوضع الداكن',
        rtlMode: 'وضع RTL',
        goToSubscription: 'اذهب إلى الاشتراك',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
