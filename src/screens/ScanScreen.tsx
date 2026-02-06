import React from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, Switch, Alert } from 'react-native';
import { useTheme } from '../constants/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { changeLanguage } from '../utils/language';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
type RootStackParamList = {
  Main: undefined;
  Auth: undefined;
  Subscription: undefined;
};

export default function ScanScreen() {
  const { colors, fonts, isDark, toggleTheme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();

 const onLanguageChange = async (lang: 'en' | 'bn' | 'ar') => {
  const previousLang = i18n.language; // current language

  await changeLanguage(lang);

  if (previousLang === 'ar' || lang === 'ar') {
    Alert.alert(
      'Restart Required',
      'Layout direction will change. Please restart the app to apply the changes.'
    );
  }
};

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      
      <Text style={[styles.title, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
        {t('scan.title')}
      </Text>

      <Text style={[styles.subtitle, { color: colors.textSecondary, fontFamily: fonts.regular }]}>
        {t('scan.subtitle')}
      </Text>

      {/* Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={{ color: colors.textPrimary, fontFamily: fonts.medium }}>
          {t('scan.darkMode')}
        </Text>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={isDark ? colors.white : colors.surface}
        />
      </View>

      {/* Language Selector */}
      <View style={styles.langRow}>
        <TouchableOpacity onPress={() => onLanguageChange('en')}>
          <Text style={[styles.langText, { color: colors.primary }]}>English</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onLanguageChange('bn')}>
          <Text style={[styles.langText, { color: colors.primary }]}>বাংলা</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onLanguageChange('ar')}>
          <Text style={[styles.langText, { color: colors.primary }]}>العربية</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Subscription')}>
        <Text style={{ color: colors.primary, marginTop: 20 }}>
          {t('scan.goToSubscription')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingStart: 16,
    paddingEnd: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 24,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  langRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  langText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
