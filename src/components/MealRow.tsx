import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../constants/ThemeProvider';

interface Props {
  title: string;
  onAdd?: () => void;
}

export default function MealRow({ title, onAdd }: Props) {
  const { colors, fonts } = useTheme();

  return (
    <TouchableOpacity style={styles.row} onPress={onAdd} activeOpacity={0.7}>
      <View style={styles.left}>
        <View style={[styles.iconBox, { backgroundColor: colors.primary + '22' }]}>
          <Icon name="restaurant" size={18} color={colors.primary} />
        </View>
        <Text style={[styles.text, { color: colors.textPrimary, fontFamily: fonts.medium }]}>
          {title}
        </Text>
      </View>

      <View style={[styles.plusBtn, { backgroundColor: colors.primary }]}>
        <Icon name="add" size={16} color={colors.white} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 15,
  },
  plusBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
