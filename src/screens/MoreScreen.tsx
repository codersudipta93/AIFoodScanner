import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { useTheme } from '../constants/ThemeProvider';
import { useTranslation } from 'react-i18next';
import ScreenContainer from '../components/ScreenContainer';
import AppHeader from '../components/AppHeader';
import { useNavigation } from '@react-navigation/native';

export default function MoreScreen() {
  const { colors, fonts } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();

  return (
    <ScreenContainer noPadding statusBarColor={colors.primary}>
      <AppHeader
        title={t('scan.title')}
        leftIcon={{ type: 'vector', name: 'arrow-back' }}
        onLeftPress={() => navigation.goBack()}
      />

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
          {t('scan.title')}
        </Text>

        <Text style={[styles.text, { color: colors.textSecondary, fontFamily: fonts.regular }]}>
          More options will appear here.
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 6,
    textAlign: 'center',
  },
  text: {
    fontSize: 14,
    textAlign: 'center',
  },
});
