import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, I18nManager } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import Icon from 'react-native-vector-icons/FontAwesome5';
import { useTheme } from '../constants/ThemeProvider';

const AnimatedIcon = Animated.createAnimatedComponent(Icon);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const isRTL = I18nManager.isRTL;

interface Props {
    size?: number;
    strokeWidth?: number;
    progress: number;
    totalCalories: number;
    remainingCalories: number;
}

export default function CalorieRing({
    size = 220,
    strokeWidth = 16,
    progress,
    totalCalories,
    remainingCalories,
}: Props) {
    const { colors, fonts } = useTheme();
    const animated = useRef(new Animated.Value(0)).current;
    const flameScale = useRef(new Animated.Value(1)).current;
    const flameColor = useRef(new Animated.Value(0)).current;

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        Animated.timing(animated, {
            toValue: progress,
            duration: 1200,
            useNativeDriver: true,
        }).start();

        // Flame pulse animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(flameScale, {
                    toValue: 1.1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(flameScale, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Color interpolation for flame
        Animated.loop(
            Animated.sequence([
                Animated.timing(flameColor, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: false,
                }),
                Animated.timing(flameColor, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: false,
                }),
            ])
        ).start();
    }, [progress]);

    const strokeDashoffset = animated.interpolate({
        inputRange: [0, 100],
        outputRange: [circumference, 0],
    });

    const flameColorAnimated = flameColor.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.secondary, '#FF6B35'] // Orange color for flame effect
    });

    return (
        <View style={styles.container}>
            <Svg width={size} height={size}>
                <Circle
                    stroke={colors.secondary}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                />

                <AnimatedCircle
                    stroke={colors.white}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={`${circumference}, ${circumference}`}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation={isRTL ? -90 : -90}
                    originX={size / 2}
                    originY={size / 2}
                />
            </Svg>

            <View style={styles.centerContent}>
                <Animated.View 
                    style={{
                        alignItems: 'center',
                        padding: 4,
                        width: 50,
                        height: 50,
                        justifyContent: 'center',
                        borderRadius: 50,
                        backgroundColor: colors.white,
                        transform: [{ scale: flameScale }]
                    }}
                >
                    <AnimatedIcon 
                        name="fire-alt" 
                        size={35} 
                        color={flameColorAnimated}
                    />
                </Animated.View>

                <Text style={[styles.remaining, { color: colors.white, fontFamily: fonts.bold, fontSize: size * 0.18 }]}>
                    {remainingCalories}
                </Text>
                <Text style={[styles.label, { color: colors.white }]}>
                    Remaining
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    centerContent: {
        position: 'absolute',
        alignItems: 'center',
    },
    remaining: {
        fontSize: 28,
        marginTop: 4,
    },
    label: {
        fontSize: 13,
        marginTop: 2,
    },
});