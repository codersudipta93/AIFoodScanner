import React, { useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions,
    I18nManager,
    StatusBar,
    Platform,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../constants/ThemeProvider';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');
const isRTL = I18nManager.isRTL;

interface Slide {
    title: string;
    subtitle: string;
    image: any;
    icon: string;
    bgColor: [string, string];
}

const slides: Slide[] = [
    {
        title: 'Scan Food Photos',
        subtitle: 'AI powered food scanner to track calories instantly.',
        image: require('../assets/images/scan.png'),
        icon: 'camera-outline',
        bgColor: ['#4ca635', '#8BAE66'],
    },
    {
        title: 'Nutrition Analytics',
        subtitle: 'Track calories, protein, fat and progress visually.',
        image: require('../assets/images/analytics.png'),
        icon: 'stats-chart-outline',
        bgColor: ['#4ca635', '#8BAE66'],
    }, {
        title: 'Smart Meal Plans',
        subtitle: 'Personalized diet plans based on your body and goals.',
        image: require('../assets/images/meal.png'),
        icon: 'restaurant-outline',
        bgColor: ['#4ca635', '#8BAE66'],
    },
    {
        title: 'Go Premium',
        subtitle: 'Unlock all premium features and get ad-free experience.',
        image: require('../assets/images/premium.png'),
        icon: 'diamond-outline',
        bgColor: ['#4ca635', '#8BAE66'],
    },
];

export default function OnboardingScreen() {
    const navigation = useNavigation();
    const { colors, fonts } = useTheme();
    const swiperRef = useRef<Swiper>(null);
    const [activeIndex, setActiveIndex] = useState<number>(0);

    const handleIndexChanged = (index: number) => {
        setActiveIndex(index);
    };

    const renderPagination = () => {
        return (
            <View style={styles.paginationContainer}>
                {slides.map((_: Slide, i: number) => (
                    <View
                        key={i}
                        style={[
                            styles.paginationDot,
                            {
                                backgroundColor: i === activeIndex ? colors.primary : colors.border,
                                width: i === activeIndex ? 28 : 8,
                            },
                        ]}
                    />
                ))}
            </View>
        );
    };

    const handleSkip = () => {
        navigation.navigate('Main' as never);
    };

    const handleNext = () => {
        if (activeIndex < slides.length - 1) {
            swiperRef.current?.scrollBy(1);
        } else {
            navigation.navigate('Main' as never);
        }
    };

    const currentSlide = slides[activeIndex];

    return (
        <View style={[styles.container,{ backgroundColor: colors.background }]}>
            <StatusBar barStyle="light-content" backgroundColor="#FDFBFE" />

            {/* Skip button positioned at top right */}
            <TouchableOpacity
                onPress={handleSkip}
                style={[
                    styles.skipButton,
                    { backgroundColor: colors.primaryDark },
                    isRTL ? styles.skipButtonRTL : styles.skipButtonLTR
                ]}
            >
                <Text style={[styles.skipText, { color: colors.white, fontFamily: fonts.medium }]}>
                    Skip
                </Text>
            </TouchableOpacity>

            {/* Progress bar */}
            <View style={styles.header}>
                <View style={styles.progressBarContainer}>
                    <View
                        style={[
                            styles.progressBar,
                            {
                                width: `${((activeIndex + 1) / slides.length) * 100}%`,
                                backgroundColor: colors.primary
                            }
                        ]}
                    />
                </View>
            </View>

            {/* Background gradient */}
            <LinearGradient
                colors={currentSlide.bgColor}
                style={styles.gradientBackground}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            <Swiper
                ref={swiperRef}
                loop={false}
                autoplayTimeout={5}
                showsButtons={false}
                showsPagination={false}
                onIndexChanged={handleIndexChanged}
                scrollEnabled={true}
                removeClippedSubviews={false}
                loadMinimal={false}
            >
                {slides.map((item: Slide, index: number) => (
                    <View
                        key={index}
                        style={styles.slide}
                    >
                        {/* Icon badge */}
                        <View style={styles.iconContainer}>
                            <LinearGradient
                                colors={item.bgColor}
                                style={styles.iconBadge}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Icon name={item.icon} size={32} color="#FFF" />
                            </LinearGradient>
                        </View>

                        {/* Illustration */}
                        <View style={[styles.imageContainer,{ borderColor: colors.primaryLight, }]}>
                            <Image
                                key={`image-${index}`}
                                source={item.image}
                                style={styles.image}
                                resizeMode="contain"
                                fadeDuration={0}
                            />
                            {/* Glow effect */}
                            <View
                                style={[
                                    styles.glowEffect,
                                    { backgroundColor: item.bgColor[0], opacity: 0.15 }
                                ]}
                            />
                        </View>

                        {/* Text content */}
                        <View style={styles.textContainer}>
                            <Text style={[styles.title, { color: colors.primary, fontFamily: fonts.bold }]}>
                                {item.title}
                            </Text>
                            <Text
                                style={[styles.subtitle, { color: colors.textSecondary, fontFamily: fonts.regular }]}
                                numberOfLines={2}
                            >
                                {item.subtitle}
                            </Text>
                        </View>
                    </View>
                ))}
            </Swiper>

            {/* Custom pagination */}
            {renderPagination()}

            {/* Action buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    onPress={handleNext}
                    style={styles.buttonWrapper}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={currentSlide.bgColor}
                        style={styles.button}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Text style={[styles.buttonText, { fontFamily: fonts.semibold }]}>
                            {activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
                        </Text>
                        <Icon
                            name={isRTL ? "arrow-back" : "arrow-forward"}
                            size={20}
                            color="#FFF"
                            style={styles.buttonIcon}
                        />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    // Skip button positioned absolutely at top right
    skipButton: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 55 : 55,
        zIndex: 100,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    skipButtonLTR: {
        right: 20,
    },
    skipButtonRTL: {
        left: 20,
    },
    skipText: {
        fontSize: 16,
        fontWeight: '500',
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? 100 : 85,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    progressBarContainer: {
        height: 3,
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: 1.5,
        marginTop: 10,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 1.5,
    },
    gradientBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: height * 0.4,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    slide: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    iconBadge: {
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    imageContainer: {
        width: width-70,
        height: width-70,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        borderRadius: width / 2,
        overflow: 'hidden',
        borderWidth:1
    },
    image: {
        width: '100%',
        height: '100%',
        zIndex: 1,
    },
    glowEffect: {
        position: 'absolute',
        width: width * 0.6,
        height: width * 0.6,
        borderRadius: width * 0.3,
        transform: [{ scale: 1.2 }],
    },
    textContainer: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 32,
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
        opacity: 0.8,
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    paginationDot: {
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    buttonContainer: {
        paddingHorizontal: 40,
        paddingBottom: Platform.OS === 'ios' ? 40 : 40,
    },
    buttonWrapper: {
        borderRadius: 30,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    button: {
        paddingVertical: 18,
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: '600',
    },
    buttonIcon: {
        marginLeft: 8,
    },
});