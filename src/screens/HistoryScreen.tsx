import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../constants/ThemeProvider';

export default function HistoryScreen() {
  const { colors, fonts } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
        History
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary, fontFamily: fonts.regular }]}>
        Your activity history will show here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, marginBottom: 6 },
  text: { fontSize: 14 },
});
