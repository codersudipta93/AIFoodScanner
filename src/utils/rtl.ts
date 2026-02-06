import { I18nManager } from 'react-native';

export const isRTL = I18nManager.isRTL;

export const direction = isRTL ? 'rtl' : 'ltr';

export const row = isRTL ? 'row-reverse' : 'row';

export const textAlign = isRTL ? 'right' : 'left';

export const start = isRTL ? 'right' : 'left';
export const end = isRTL ? 'left' : 'right';

export const scaleX = isRTL ? -1 : 1; // icon mirror

export const applyRTL = (enable: boolean) => {
  I18nManager.allowRTL(enable);
  I18nManager.forceRTL(enable);
};

