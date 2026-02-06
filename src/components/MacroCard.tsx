import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../constants/ThemeProvider';

interface Props {
  title: string;
  value: string;
  icon: string;
}

export default function MacroCard({ title, value, icon }: Props) {
  const { colors, fonts } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <Icon name={icon} size={28} color={colors.primary} />
      <Text style={[styles.title, { color: colors.textPrimary, fontFamily: fonts.semibold }]}>
        {title}
      </Text>
      <Text style={[styles.value, { color: colors.textSecondary, fontFamily: fonts.regular }]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '23%',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 12,
    marginTop: 6,
  },
  value: {
    fontSize: 11,
    marginTop: 2,
  },
});
