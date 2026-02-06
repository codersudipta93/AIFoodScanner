import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../constants/ThemeProvider';

export default function InsightsScreen() {
  const { colors, fonts } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
        Insights
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary, fontFamily: fonts.regular }]}>
        Analytics and insights will be shown here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, marginBottom: 6 },
  text: { fontSize: 14 },
});
