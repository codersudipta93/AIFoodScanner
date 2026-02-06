import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, I18nManager, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Icon2 from 'react-native-vector-icons/FontAwesome6';

import { useTheme } from '../constants/ThemeProvider';

export default function CustomTabBar({ state, navigation }: any) {
  const { colors, fonts, isDark } = useTheme();
  const isRTL = I18nManager.isRTL;

  const routes = isRTL ? [...state.routes].reverse() : state.routes;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          borderTopColor: isDark ? 'transparent' : colors.border,
          shadowColor: isDark ? '#000' : '#000',
        },
      ]}
    >
      {routes.map((route: any) => {
        const realIndex = state.routes.findIndex((r: any) => r.key === route.key);
        const isFocused = state.index === realIndex;

        const onPress = () => navigation.navigate(route.name);

        let icon = 'scan-outline';
        if (route.name === 'Scan') icon = 'fire-flame-curved';
        if (route.name === 'History') icon = 'time-outline';
        if (route.name === 'Insights') icon = 'bar-chart-outline';
        if (route.name === 'More') icon = 'logo-windows';

        const isCenter = route.name === 'Scan';

        if (isCenter) {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.9}
              style={[
                styles.centerButton,
                {
                  backgroundColor: colors.primary,
                  shadowColor: colors.primary,
                },
              ]}
            >
              <Icon2 name={icon} size={35} color={colors.white} />
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity key={route.key} onPress={onPress} style={styles.tab}>
            <Icon
              name={icon}
              size={25}
              color={isFocused ? colors.primary : colors.textSecondary}
            />
            <Text
              style={{
                fontSize: 11,
                marginTop: 4,
                color: isFocused ? colors.primary : colors.textSecondary,
                fontFamily: fonts.medium,
              }}
            >
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 72,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: Platform.OS === 'ios' ? 0.5 : 0,
    elevation: 15, // Android shadow
    shadowOffset: { width: 0, height: -4 }, // iOS shadow
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    elevation: 10,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
});
