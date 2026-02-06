import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  I18nManager,
  ScrollView,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../constants/ThemeProvider';
import ScreenContainer from '../components/ScreenContainer';
import AppHeader from '../components/AppHeader';


const isRTL = I18nManager.isRTL;

export default function SubscriptionScreen() {
  const { colors, fonts, shadow, isDark } = useTheme();
  const [selected, setSelected] = useState<'year' | 'week'>('year');

  return (
    <ScreenContainer noPadding scroll statusBarColor={colors.primary}>
      <AppHeader title="Select your plan" />

      <ScrollView contentContainerStyle={styles.container}>

        {/* Illustration Section */}
        <View style={styles.heroSection}>
          <Image source={require('../assets/images/subscription.png')} style={{ width: 320, height: 320,objectFit:'contain', marginBottom: 20 }} />
        </View>

        {/* Year Plan */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setSelected('year')}
          style={[
            styles.planCard,
            {
              borderColor:
                selected === 'year' ? colors.primary : colors.border,
              backgroundColor: colors.surface,
            },
            
          ]}
        >
          {selected === 'year' && (
            <View
              style={[
                styles.badge,
                { backgroundColor: colors.primary },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  { color: colors.white, fontFamily: fonts.medium },
                ]}
              >
                Most Popular
              </Text>
            </View>
          )}

          <View style={styles.planRow}>
            <View style={styles.leftRow}>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor:
                      selected === 'year'
                        ? colors.primary
                        : colors.border,
                  },
                ]}
              >
                {selected === 'year' && (
                  <View
                    style={[
                      styles.radioInner,
                      { backgroundColor: colors.primary },
                    ]}
                  />
                )}
              </View>

              <View style={{ marginLeft: 12 }}>
                <Text
                  style={[
                    styles.planTitle,
                    { color: colors.textPrimary, fontFamily: fonts.bold },
                  ]}
                >
                  1-year plan
                </Text>

                <Text
                  style={[
                    styles.planSubtitle,
                    { color: colors.textSecondary },
                  ]}
                >
                  ₹7,300.00 for the first year
                </Text>
              </View>
            </View>

            <Text
              style={[
                styles.price,
                { color: colors.primary, fontFamily: fonts.bold },
              ]}
            >
              ₹7,300
            </Text>
          </View>

          <View
            style={[
              styles.trialRow,
              { backgroundColor: colors.primary + '15' },
            ]}
          >
            <Icon name="gift-outline" size={18} color={colors.primary} />
            <Text
              style={[
                styles.trialText,
                { color: colors.primary, fontFamily: fonts.medium },
              ]}
            >
              See how the 7-day free trial works
            </Text>
            <Icon
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={colors.primary}
            />
          </View>
        </TouchableOpacity>

        {/* Weekly Plan */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setSelected('week')}
          style={[
            styles.planCard,
            {
              borderColor:
                selected === 'week' ? colors.primary : colors.border,
              backgroundColor: colors.surface,
            },
            
          ]}
        >
          <View style={styles.planRow}>
            <View style={styles.leftRow}>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor:
                      selected === 'week'
                        ? colors.primary
                        : colors.border,
                  },
                ]}
              >
                {selected === 'week' && (
                  <View
                    style={[
                      styles.radioInner,
                      { backgroundColor: colors.primary },
                    ]}
                  />
                )}
              </View>

              <Text
                style={[
                  styles.planTitle,
                  {
                    marginLeft: 12,
                    color: colors.textPrimary,
                    fontFamily: fonts.bold,
                  },
                ]}
              >
                1-week plan
              </Text>
            </View>

            <Text
              style={[
                styles.price,
                { color: colors.textPrimary, fontFamily: fonts.bold },
              ]}
            >
              ₹620
            </Text>
          </View>
        </TouchableOpacity>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueBtn,
            { backgroundColor: colors.primary }
          ]}
        >
          <Text
            style={[
              styles.continueText,
              { color: colors.white, fontFamily: fonts.semibold },
            ]}
          >
            Continue
          </Text>
        </TouchableOpacity>

        {/* Terms */}
        <Text
          style={[
            styles.footerText,
            { color: colors.textSecondary },
          ]}
        >
          Pay in 7 days. Subscription auto-renews until canceled.
        </Text>

        {/* <View style={styles.linksRow}>
          <Text style={[styles.link, { color: colors.primary }]}>
            Subscription Terms
          </Text>
          <Text style={[styles.link, { color: colors.primary }]}>
            T&C
          </Text>
          <Text style={[styles.link, { color: colors.primary }]}>
            Privacy Policy
          </Text>
        </View> */}

      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  heroCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  planCard: {
    borderWidth: 1.5,
    borderRadius: 20,
    padding: 16,
    marginBottom: 18,
  },
  badge: {
    position: 'absolute',
    top: -12,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
  },
  badgeText: {
    fontSize: 12,
  },
  planRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  planTitle: {
    fontSize: 16,
  },
  planSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  price: {
    fontSize: 16,
  },
  trialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    padding: 10,
    borderRadius: 12,
    justifyContent: 'space-between',
  },
  trialText: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 13,
  },
  continueBtn: {
    marginTop: 30,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  continueText: {
    fontSize: 18,
  },
  footerText: {
    textAlign: 'center',
    marginTop: 14,
    fontSize: 13,
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  link: {
    fontSize: 13,
  },
});
