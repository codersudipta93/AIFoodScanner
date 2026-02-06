import { colors,sizes,fonts} from "./index";

const theme = {
  colors,
  sizes,
  fonts,
  
  light: {
    background: colors.background,
    surface: colors.surface,
    textPrimary: colors.textPrimary,
    textSecondary: colors.textSecondary,
    border: colors.border,
    placeholder: colors.placeholder,
    success: colors.success,
    error: colors.error,
    warning: colors.warning,
    info: colors.info,
  },

  dark: {
    background: colors.black,
    surface: colors.surface,
    textPrimary: colors.textPrimary,
    textSecondary: colors.textSecondary,
    border: colors.border,
    placeholder: colors.placeholder,
    success: colors.success,
    error: colors.error,
    warning: colors.warning,
    info: colors.info,
  },

  shadow: {
    small: {
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 4,
    },
    large: {
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 8,
    },
  },
};

export default theme;
