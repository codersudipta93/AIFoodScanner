import React, { useRef, useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    I18nManager,
    TouchableOpacity,
    Image,
    Animated,
    Modal,
    Dimensions
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../constants/ThemeProvider';

import ScreenContainer from '../components/ScreenContainer';
import CalorieRing from '../components/CalorieRing';
import MacroCard from '../components/MacroCard';
import AppHeader from '../components/AppHeader';
import { useNavigation } from '@react-navigation/native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const isRTL = I18nManager.isRTL;

// Type definitions
interface FoodOption {
    id: number;
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    gradient: string[];
}

interface ActivityOption {
    id: number;
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    gradient: string[];
}

interface EquationChipProps {
    label: string;
    value: number;
    negative?: boolean;
}

interface ScanCardProps {
    title: string;
    calories: string;
    macroInfo: string;
    time: string;
    icon: string;
    color: string;
    progress: number
}

interface StatItemProps {
    icon: string;
    label: string;
    value: string;
    progress: number;
    color: string;
}

export default function DashboardScreen() {
    const navigation = useNavigation();
    const { colors, fonts } = useTheme();
    const [showFoodBottomSheet, setShowFoodBottomSheet] = useState(false);
    const [showActivityBottomSheet, setShowActivityBottomSheet] = useState(false);

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;
    const foodSheetAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
    const activitySheetAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
    const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

    const total = 2000;
    const intake = 500;
    const exercise = 100;
    const remaining = total - intake + exercise;
    const progress = (remaining / total) * 100;

    const recentScans = [
        {
            id: 1,
            title: "Chicken Biryani",
            calories: "420",
            macroInfo: "42C • 28P • 16F",
            time: "12:30 PM",
            icon: "restaurant",
            color: "#FF6B6B",
            progress: 0.7
        },
        {
            id: 2,
            title: "Green Salad Bowl",
            calories: "180",
            macroInfo: "22C • 8P • 6F",
            time: "2:00 PM",
            icon: "leaf",
            color: "#4ECDC4",
            progress: 0.3
        },
        {
            id: 3,
            title: "Roti & Dal",
            calories: "260",
            macroInfo: "38C • 12P • 6F",
            time: "8:00 PM",
            icon: "nutrition",
            color: "#FFD166",
            progress: 0.5
        }
    ];

    // Food Bottom sheet options
    const foodOptions: FoodOption[] = [
        {
            id: 1,
            title: 'Scan Food',
            subtitle: 'AI camera scanning',
            icon: 'camera-outline',
            color: colors.primary,
            gradient: [colors.primary, colors.primaryLight]
        },
        {
            id: 2,
            title: 'Scan Label',
            subtitle: 'Barcode & nutrition facts',
            icon: 'barcode-outline',
            color: colors.secondary,
            gradient: [colors.secondary, colors.secondaryLight]
        },
        {
            id: 3,
            title: 'From Gallery',
            subtitle: 'Select from photos',
            icon: 'images-outline',
            color: colors.info,
            gradient: [colors.info, '#4FC3F7']
        },
        {
            id: 4,
            title: 'Add Manually',
            subtitle: 'Enter details manually',
            icon: 'create-outline',
            color: colors.warning,
            gradient: [colors.warning, '#FFD166']
        }
    ];

    // Activity Bottom sheet options
    const activityOptions: ActivityOption[] = [
        {
            id: 1,
            title: 'Add Exercise',
            subtitle: 'Log your workout',
            icon: 'barbell-outline',
            color: colors.success,
            gradient: [colors.success, '#4CAF50']
        },
        {
            id: 2,
            title: 'Add Water',
            subtitle: 'Log water consumption',
            icon: 'water-outline',
            color: colors.info,
            gradient: [colors.info, '#2196F3']
        }
    ];

    // Glow animation for FAB
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(glowAnim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(glowAnim, {
                    toValue: 0.3,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        Animated.loop(
            Animated.sequence([
                Animated.spring(scaleAnim, {
                    toValue: 1.05,
                    friction: 3,
                    tension: 40,
                    useNativeDriver: true,
                }),
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 3,
                    tension: 40,
                    useNativeDriver: true,
                }),
                Animated.delay(1000),
            ])
        ).start();
    }, []);

    // Food Bottom sheet animation
    useEffect(() => {
        if (showFoodBottomSheet) {
            Animated.spring(foodSheetAnim, {
                toValue: 0,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.spring(foodSheetAnim, {
                toValue: SCREEN_HEIGHT,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }).start();
        }
    }, [showFoodBottomSheet]);

    // Activity Bottom sheet animation
    useEffect(() => {
        if (showActivityBottomSheet) {
            Animated.spring(activitySheetAnim, {
                toValue: 0,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.spring(activitySheetAnim, {
                toValue: SCREEN_HEIGHT,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }).start();
        }
    }, [showActivityBottomSheet]);

    // Interpolations
    const glowOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.8]
    });

    const shadowOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.4, 0.9]
    });

    const iconScale = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.1]
    });

    const handleFabPress = () => {
        setShowFoodBottomSheet(true);
    };

    const handleActivityAddPress = () => {
        setShowActivityBottomSheet(true);
    };

    const handleFoodOptionPress = (option: FoodOption) => {
        console.log('Selected:', option.title);
        setShowFoodBottomSheet(false);
        // Navigate to respective screen
    };

    const handleActivityOptionPress = (option: ActivityOption) => {
        console.log('Selected:', option.title);
        setShowActivityBottomSheet(false);
        // Navigate to respective screen
    };

    const renderFoodBottomSheet = () => (
        <Modal
            transparent
            visible={showFoodBottomSheet}
            animationType="none"
            onRequestClose={() => setShowFoodBottomSheet(false)}
        >
            <TouchableOpacity
                style={styles.sheetOverlay}
                activeOpacity={1}
                onPress={() => setShowFoodBottomSheet(false)}
            >
                <Animated.View 
                    style={[
                        styles.sheetContainer,
                        { transform: [{ translateY: foodSheetAnim }] }
                    ]}
                >
                    {/* Sheet Handle */}
                    <View style={styles.sheetHandleContainer}>
                        <View style={styles.sheetHandle} />
                    </View>

                    {/* Sheet Header */}
                    <View style={styles.sheetHeader}>
                        <Text style={[styles.sheetTitle, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
                            Add Food
                        </Text>
                        <Text style={[styles.sheetSubtitle, { color: colors.textSecondary }]}>
                            Choose a quick method to log faster
                        </Text>
                    </View>

                    {/* Options Grid */}
                    <View style={styles.optionsGrid}>
                        {foodOptions.map((option: FoodOption) => (
                            <TouchableOpacity
                                key={option.id}
                                style={styles.optionCard}
                                onPress={() => handleFoodOptionPress(option)}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={option.gradient}
                                    style={styles.optionIconContainer}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Icon name={option.icon} size={28} color="#FFFFFF" />
                                </LinearGradient>
                                
                                <View style={styles.optionContent}>
                                    <Text style={[styles.optionTitle, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
                                        {option.title}
                                    </Text>
                                    <Text style={[styles.optionSubtitle, { color: colors.textSecondary }]}>
                                        {option.subtitle}
                                    </Text>
                                </View>

                                <Icon 
                                    name="chevron-forward" 
                                    size={20} 
                                    color={colors.textSecondary} 
                                    style={styles.optionArrow}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Close Button */}
                    <TouchableOpacity
                        style={[styles.closeButton, { backgroundColor: colors.primaryDark }]}
                        onPress={() => setShowFoodBottomSheet(false)}
                    >
                        <Text style={[styles.closeButtonText, { color: colors.white, fontFamily: fonts.medium }]}>
                            Cancel
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </TouchableOpacity>
        </Modal>
    );

    const renderActivityBottomSheet = () => (
        <Modal
            transparent
            visible={showActivityBottomSheet}
            animationType="none"
            onRequestClose={() => setShowActivityBottomSheet(false)}
        >
            <TouchableOpacity
                style={styles.sheetOverlay}
                activeOpacity={1}
                onPress={() => setShowActivityBottomSheet(false)}
            >
                <Animated.View 
                    style={[
                        styles.sheetContainer,
                        { transform: [{ translateY: activitySheetAnim }] }
                    ]}
                >
                    {/* Sheet Handle */}
                    <View style={styles.sheetHandleContainer}>
                        <View style={styles.sheetHandle} />
                    </View>

                    {/* Sheet Header */}
                    <View style={styles.sheetHeader}>
                        <Text style={[styles.sheetTitle, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
                            Add Your Activity
                        </Text>
                        <Text style={[styles.sheetSubtitle, { color: colors.textSecondary }]}>
                            Choose a quick method to log faster
                        </Text>
                    </View>

                    {/* Options Grid */}
                    <View style={styles.optionsGrid}>
                        {activityOptions.map((option: ActivityOption) => (
                            <TouchableOpacity
                                key={option.id}
                                style={styles.optionCard}
                                onPress={() => handleActivityOptionPress(option)}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={option.gradient}
                                    style={styles.optionIconContainer}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Icon name={option.icon} size={28} color="#FFFFFF" />
                                </LinearGradient>
                                
                                <View style={styles.optionContent}>
                                    <Text style={[styles.optionTitle, { color: colors.textPrimary, fontFamily: fonts.bold }]}>
                                        {option.title}
                                    </Text>
                                    <Text style={[styles.optionSubtitle, { color: colors.textSecondary }]}>
                                        {option.subtitle}
                                    </Text>
                                </View>

                                <Icon 
                                    name="chevron-forward" 
                                    size={20} 
                                    color={colors.textSecondary} 
                                    style={styles.optionArrow}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Close Button */}
                    <TouchableOpacity
                        style={[styles.closeButton, { backgroundColor: colors.primaryDark }]}
                        onPress={() => setShowActivityBottomSheet(false)}
                    >
                        <Text style={[styles.closeButtonText, { color: colors.white, fontFamily: fonts.medium }]}>
                            Cancel
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </TouchableOpacity>
        </Modal>
    );

    return (
        <ScreenContainer noPadding statusBarColor={colors.primary}>
            <AppHeader
                title="AI Food Scanner"
                rightIcon={{ type: 'vector', name: 'diamond' }}
                onRightPress={()=>{navigation.navigate('Subscription' as never);}}
            />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Ring Header */}
                <LinearGradient
                    colors={[colors.primary, colors.primaryLight]}
                    style={styles.header}
                >
                    <CalorieRing
                        progress={progress}
                        totalCalories={total}
                        remainingCalories={remaining}
                    />

                    {/* Premium Equation Chips */}
                    <View style={styles.equationRow}>
                        <EquationChip label="Targeted Calories" value={total} />
                        <EquationChip label="Today's Intake" value={intake} />
                        <EquationChip label="Exercise" value={exercise} negative />
                    </View>

                    <LinearGradient
                        colors={[colors.info, colors.black]}
                        style={styles.heroBadge}
                    >
                        <Text style={styles.heroBadgeText}>AI-POWERED</Text>
                    </LinearGradient>
                </LinearGradient>

                <View style={styles.body}>
                    {/* Original Today's Macro Section */}
                    <LinearGradient
                        colors={[colors.secondaryDark, colors.secondary, colors.secondaryLight]}
                        style={[styles.originalMacroCard]}
                    >
                        <Text style={[styles.sectionTitle, { fontFamily: fonts.bold, color: colors.white }]}>
                            Today's Macros
                        </Text>

                        <View style={styles.macroGrid}>
                            <MacroCard title="Carbs" value="0 / 119g" icon="nutrition" />
                            <MacroCard title="Protein" value="0 / 89g" icon="fitness" />
                            <MacroCard title="Fat" value="0 / 39g" icon="water" />
                            <MacroCard title="Fiber" value="0 / 16g" icon="leaf" />
                        </View>
                    </LinearGradient>

                    {/* Enhanced Today's Activity Section */}
                    <LinearGradient
                        colors={[colors.primary, colors.primaryLight]}
                        style={styles.statsCard}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { fontFamily: fonts.bold, color: "#ffffff" }]}>
                                Today's Activity
                            </Text>
                            <TouchableOpacity onPress={handleActivityAddPress}>
                                <Icon name="add-circle" size={32} color="#ffffff" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.statsGrid}>
                            <StatItem
                                icon="water-outline"
                                label="Water"
                                value="1.2L/2L"
                                progress={0.6}
                                color="#ffffff"
                            />
                            <StatItem
                                icon="walk-outline"
                                label="Steps"
                                value="3,456"
                                progress={0.35}
                                color="#ffffff"
                            />
                            <StatItem
                                icon="barbell-outline"
                                label="Exercise"
                                value="45 min"
                                progress={0.75}
                                color="#ffffff"
                            />
                            <StatItem
                                icon="bed-outline"
                                label="Sleep"
                                value="7h 20m"
                                progress={0.92}
                                color="#ffffff"
                            />
                        </View>
                    </LinearGradient>

                    {/* Enhanced Recent Scans Section - Vertical List */}
                    <LinearGradient
                        colors={[colors.primary, colors.primaryLight]} 
                        style={styles.sectionContainer}
                    >
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={[styles.sectionTitle, { fontFamily: fonts.bold, color: colors.white, marginBottom: 8 }]}>
                                    Recent Scans
                                </Text>
                                <Text style={[styles.sectionSubtitle, { color: colors.surface }]}>
                                    AI-powered food analysis
                                </Text>
                            </View>
                        </View>

                        <View style={styles.verticalScanList}>
                            {recentScans.map((item) => (
                                <ScanCard
                                    key={item.id}
                                    title={item.title}
                                    calories={item.calories}
                                    macroInfo={item.macroInfo}
                                    time={item.time}
                                    icon={item.icon}
                                    color={item.color}
                                    progress={item.progress}
                                    
                                />
                            ))}
                        </View>
                    </LinearGradient>
                </View>
            </ScrollView>

            {/* Bottom Sheets */}
            {renderFoodBottomSheet()}
            {renderActivityBottomSheet()}

            {/* Floating Scan Button */}
            <View style={styles.aiButtonContainer}>
                {/* Glow Layer */}
                <Animated.View
                    style={[
                        styles.aiBtnGlow,
                        {
                            backgroundColor: colors.secondaryLight,
                            opacity: glowOpacity,
                            transform: [{ scale: scaleAnim }],
                        }
                    ]}
                />
                
                {/* Main Button */}
                <AnimatedTouchableOpacity
                    style={[
                        styles.aiBtn,
                        {
                            backgroundColor: colors.info,
                            shadowOpacity: shadowOpacity,
                            transform: [{ scale: scaleAnim }],
                            shadowColor: colors.primary,
                        }
                    ]}
                    onPress={handleFabPress}
                    activeOpacity={0.8}
                >
                    <Icon name="add" size={28} color="#FFFFFF" />
                </AnimatedTouchableOpacity>
            </View>
        </ScreenContainer>
    );
}

const EquationChip = ({ label, value, negative = false }: EquationChipProps) => {
    const { colors, fonts } = useTheme();

    return (
        <View style={[styles.chip, { backgroundColor: colors.primaryDark }]}>
            <Text style={[styles.chipValue, { color: colors.white, fontFamily: fonts.bold }]}>
                {negative ? '-' : ''}{value}
            </Text>
            <Text style={[styles.chipLabel, { color: colors.secondaryLight, fontFamily: fonts.regular }]}>
                {label}
            </Text>
        </View>
    );
};

const ScanCard = ({ title, calories, macroInfo, time, icon, color, progress }: ScanCardProps) => {
    const { colors, fonts } = useTheme();

    return (
        <View style={[styles.scanCard, {
            backgroundColor: "#ffffff",
            borderColor: colors.border + '50'
        }]}>
            {/* Left Icon Section */}
            <View style={[styles.scanCardIcon, { backgroundColor: color + '20' }]}>
                <Icon name={icon} size={24} color={color} />
            </View>

            {/* Main Content */}
            <View style={styles.scanCardContent}>
                <View style={styles.scanCardHeader}>
                    <View>
                        <Text style={[styles.scanTitle, {
                            fontFamily: fonts.bold,
                            color: colors.textPrimary
                        }]}>
                            {title}
                        </Text>
                        <Text style={[styles.scanTime, { color: colors.textSecondary }]}>
                            {time}
                        </Text>
                    </View>
                   
                </View>

                <View style={styles.scanCardBody}>
                    <View style={styles.calorieSection}>
                        <Text style={[styles.calorieValue, {
                            color: colors.textPrimary,
                            fontFamily: fonts.bold
                        }]}>
                            {calories}
                            <Text style={[styles.calorieUnit, { color: colors.textSecondary }]}>
                                {' '}kcal
                            </Text>
                        </Text>
                        <Text style={[styles.macroInfo, { color: colors.textSecondary }]}>
                            {macroInfo}
                        </Text>
                    </View>

                    {/* Progress Section */}
                    <View style={styles.progressSection}>
                        <View style={styles.progressInfo}>
                            <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
                                Daily Goal
                            </Text>
                            <Text style={[styles.progressPercent, {
                                color: colors.textPrimary,
                                fontFamily: fonts.bold
                            }]}>
                                {Math.round(progress * 100)}%
                            </Text>
                        </View>

                        <View style={[styles.progressBarContainer, {
                            backgroundColor: colors.background + '80'
                        }]}>
                            <View style={[styles.progressFill, {
                                width: `${progress * 100}%`,
                                backgroundColor: color
                            }]} />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

const StatItem = ({ icon, label, value, progress, color }: StatItemProps) => {
    const { colors, fonts } = useTheme();

    return (
        <View style={styles.statItem}>
            <View style={styles.statHeader}>
                <View style={[styles.statIconContainer, { backgroundColor: colors.white }]}>
                    <Icon name={icon} size={20} color={colors.primary} />
                </View>
                <Text style={[styles.statLabel, { color: colors.white, fontFamily: fonts.medium }]}>
                    {label}
                </Text>
            </View>

            <Text style={[styles.statValue, { color: colors.white, fontFamily: fonts.bold }]}>
                {value}
            </Text>

            <View style={[styles.miniProgressBar, { backgroundColor: colors.white + '40' }]}>
                <View style={[styles.miniProgressFill, {
                    width: `${progress * 100}%`,
                    backgroundColor: colors.white
                }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        paddingTop: 10,
        paddingBottom: 15,
        alignItems: 'center',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    equationRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: 12,
    },
    chip: {
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 6,
        alignItems: 'center',
        margin: 4,
        minWidth: 100,
    },
    chipValue: {
        fontSize: 14,
    },
    chipLabel: {
        fontSize: 12,
        opacity: 0.85,
    },
    body: {
        padding: 16,
        paddingHorizontal: 4,
    },
    originalMacroCard: {
        borderRadius: 18,
        padding: 14,
        marginBottom: 20,
        elevation: 4,
    },
    macroGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    sectionTitle: {
        fontSize: 16,
        marginBottom: 10,
    },
    statsCard: {
        borderRadius: 18,
        padding: 14,
        marginBottom: 20,
        elevation: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    statItem: {
        width: '48%',
        padding: 12,
        marginBottom: 10,
    },
    statHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    statIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    statLabel: {
        fontSize: 12,
        flex: 1,
    },
    statValue: {
        fontSize: 16,
        marginBottom: 8,
    },
    miniProgressBar: {
        height: 4,
        borderRadius: 2,
        overflow: 'hidden',
    },
    miniProgressFill: {
        height: '100%',
        borderRadius: 2,
    },
    heroBadge: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 15,
    },
    heroBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    sectionContainer: {
        marginBottom: 20,
        borderRadius: 18,
        padding: 14,
        elevation: 2,
    },
    sectionSubtitle: {
        fontSize: 12,
        marginTop: 0,
    },
    seeAllBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    seeAllText: {
        fontSize: 14,
    },
    verticalScanList: {
        marginTop: 12,
    },
    scanCard: {
        flexDirection: 'row',
        borderRadius: 16,
        marginBottom: 12,
        padding: 12,
        borderWidth: 1,
        elevation: 2,
    },
    scanCardIcon: {
        width: 50,
        height: 50,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        alignSelf: 'center',
    },
    scanCardContent: {
        flex: 1,
    },
    scanCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    scanTitle: {
        fontSize: 15,
        marginBottom: 2,
    },
    scanTime: {
        fontSize: 12,
        opacity: 0.7,
    },
    scanCardBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    calorieSection: {
        flex: 1,
    },
    calorieValue: {
        fontSize: 18,
        marginBottom: 2,
    },
    calorieUnit: {
        fontSize: 12,
    },
    macroInfo: {
        fontSize: 11,
        opacity: 0.8,
    },
    progressSection: {
        width: '45%',
        alignItems: 'flex-end',
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 4,
    },
    progressLabel: {
        fontSize: 11,
    },
    progressPercent: {
        fontSize: 12,
    },
    progressBarContainer: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        width: '100%',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    aiButtonContainer: {
        position: 'absolute',
        bottom: 28,
        right: isRTL ? undefined : 20,
        left: isRTL ? 20 : undefined,
        alignItems: 'center',
        justifyContent: 'center',
    },
    aiBtnGlow: {
        position: 'absolute',
        width: 70,
        height: 70,
        borderRadius: 35,
        shadowColor: '#4FC3F7',
        shadowOffset: { width: 0, height: 0 },
        shadowRadius: 20,
        elevation: 15,
        zIndex: 9,
    },
    aiBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 12,
        elevation: 10,
        zIndex: 10,
    },
    
    // Bottom Sheet Styles
    sheetOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    sheetContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingBottom: 30,
        maxHeight: SCREEN_HEIGHT * 0.8,
    },
    sheetHandleContainer: {
        alignItems: 'center',
        paddingVertical: 12,
    },
    sheetHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
    },
    sheetHeader: {
        paddingHorizontal: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    sheetTitle: {
        fontSize: 24,
        marginBottom: 4,
    },
    sheetSubtitle: {
        fontSize: 14,
    },
    optionsGrid: {
        padding: 20,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#F8F9FA',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E9ECEF',
    },
    optionIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 16,
        marginBottom: 2,
    },
    optionSubtitle: {
        fontSize: 12,
        opacity: 0.8,
    },
    optionArrow: {
        marginLeft: 8,
    },
    closeButton: {
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E9ECEF',
    },
    closeButtonText: {
        fontSize: 16,
    },
});