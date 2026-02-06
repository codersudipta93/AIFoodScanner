import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../constants/ThemeProvider';

interface Props {
  children: React.ReactNode;
  scroll?: boolean;
  noPadding?: boolean;
  statusBarColor?: string;
}

export default function ScreenContainer({
  children,
  scroll = false,
  noPadding = false,
  statusBarColor,
}: Props) {
  const { colors, isDark } = useTheme();
  const barColor = statusBarColor || colors.background;

  const Content = (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingHorizontal: noPadding ? 0 : 16,
        },
      ]}
    >
      {children}
    </View>
  );

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={barColor}
      />

      <SafeAreaView edges={['top']} style={{ backgroundColor: barColor }} />

      <SafeAreaView edges={['left', 'right']} style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {scroll ? (
            <ScrollView contentContainerStyle={styles.flexGrow}>
              {Content}
            </ScrollView>
          ) : (
            Content
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: 'red',
  },
  flex: {
    flex: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
  },
});
