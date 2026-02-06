import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  I18nManager,
  Dimensions,
  Image,
  Alert,
  ScrollView,
  ImageSourcePropType,
  Animated,
  Easing
} from 'react-native';
import { useTheme } from '../constants/ThemeProvider';
import ScreenContainer from '../components/ScreenContainer';
import AppHeader from '../components/AppHeader';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary, ImageLibraryOptions, CameraOptions } from 'react-native-image-picker';
import NutritionResultModal from '../components/NutritionResultModal';
import LottieView from 'lottie-react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 40;
const ANIMATION_DURATION = 300;

// Types
interface NutritionData {
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  servingSize: string;
  ingredients: string[];
}

// Mock nutrition data
const mockNutritionData: NutritionData = {
  foodName: "Chicken Salad",
  calories: 320,
  protein: 28,
  carbs: 12,
  fat: 18,
  fiber: 6,
  sugar: 4,
  servingSize: "1 bowl (350g)",
  ingredients: ["Chicken Breast", "Lettuce", "Tomato", "Cucumber", "Olive Oil", "Lemon Juice"]
};

const FoodScannerScreen: React.FC = () => {
  const { colors, fonts,  } = useTheme();
  const [selectedImage, setSelectedImage] = useState<ImageSourcePropType | null>(null);
  const [showResultModal, setShowResultModal] = useState<boolean>(false);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [imageSource, setImageSource] = useState<string>('');
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Open camera
  const openCamera = () => {
    const options: CameraOptions = {
      mediaType: 'photo',
      quality: 0.9,
      maxWidth: 1080,
      maxHeight: 1080,
      saveToPhotos: true,
      cameraType: 'back',
    };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorCode) {
        Alert.alert('Error', 'Camera error: ' + response.errorMessage);
      } else if (response.assets && response.assets[0]?.uri) {
        const source = { uri: response.assets[0].uri };
        setSelectedImage(source);
        setImageSource('camera');
        triggerImageSelectAnimation();
      }
    });
  };

  // Open gallery
  const openGallery = () => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      quality: 0.9,
      maxWidth: 1080,
      maxHeight: 1080,
      selectionLimit: 1,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled gallery');
      } else if (response.errorCode) {
        Alert.alert('Error', 'Gallery error: ' + response.errorMessage);
      } else if (response.assets && response.assets[0]?.uri) {
        const source = { uri: response.assets[0].uri };
        setSelectedImage(source);
        setImageSource('gallery');
        triggerImageSelectAnimation();
      }
    });
  };

  const triggerImageSelectAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.02,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Analyze food

// Fixed version:
const analyzeFood = async () => {
  
};

  // Clear selected image
  const clearImage = () => {
    Animated.timing(fadeAnim, {
      toValue: 0.5,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setSelectedImage(null);
      setImageSource('');
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
  };

  const renderImagePreview = () => (
    <Animated.View 
      style={[
        styles.imagePreviewContainer,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }, { translateY: slideAnim }],
        },
      ]}
    >
      {selectedImage ? (
        <View style={styles.selectedImageWrapper}>
          <Image 
            source={selectedImage} 
            style={styles.selectedImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.7)', 'transparent']}
            style={styles.imageTopOverlay}
          />
          <View style={styles.imageOverlayContent}>
            <LinearGradient
              colors={['#34D399', '#10B981']}
              style={styles.imageSourceBadge}
            >
              <Icon 
                name={imageSource === 'camera' ? 'camera' : 'image'} 
                size={14} 
                color="#FFFFFF" 
              />
              <Text style={styles.imageSourceText}>
                {imageSource === 'camera' ? 'Camera' : 'Gallery'}
              </Text>
            </LinearGradient>
            <TouchableOpacity 
              style={styles.clearImageBtn}
              onPress={clearImage}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#FF6B6B', '#FF4757']}
                style={styles.clearImageBtnGradient}
              >
                <Icon name="close" size={20} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity 
          style={styles.cameraPlaceholder}
          onPress={openCamera}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.placeholderGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.placeholderIconContainer}>
              <Icon name="camera-outline" size={52} color="#FFFFFF" />
              <View style={styles.placeholderIconRing} />
            </View>
            <Text style={styles.placeholderTitle}>Capture Your Meal</Text>
            <Text style={styles.placeholderSubtitle}>
              Take a clear photo for accurate nutrition analysis
            </Text>
            <View style={styles.placeholderHint}>
              <Icon name="sparkles" size={16} color="#FFD700" />
              <Text style={styles.placeholderHintText}>Tap to open camera</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </Animated.View>
  );

  const renderActionButtons = () => (
    <Animated.View 
      style={[
        styles.actionButtonsContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.buttonRow}>
        <TouchableOpacity 
          onPress={openCamera}
          style={styles.actionButton}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#34D399', '#10B981']}
            style={styles.actionButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.buttonIconWrapper}>
              <Icon name="camera" size={26} color="#FFFFFF" />
            </View>
            <Text style={styles.actionButtonText}>Camera</Text>
            <Text style={styles.actionButtonSubtext}>Take Photo</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={openGallery}
          style={[styles.actionButton, styles.galleryButton]}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.actionButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.buttonIconWrapper}>
              <Icon name="images" size={26} color="#FFFFFF" />
            </View>
            <Text style={styles.actionButtonText}>Gallery</Text>
            <Text style={styles.actionButtonSubtext}>Choose Photo</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderAnalyzeButton = () => {
    if (!selectedImage) return null;

    return (
      <Animated.View 
        style={[
          styles.analyzeContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <TouchableOpacity 
          onPress={analyzeFood}
          style={styles.analyzeButtonWrapper}
          activeOpacity={0.9}
          disabled={analyzing}
        >
          <LinearGradient
            colors={analyzing ? ['#94a3b8', '#64748b'] : ['#8b5cf6', '#7c3aed']}
            style={styles.analyzeButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {analyzing ? (
              <View style={styles.analyzingContent}>
                {/* <LottieView
                  source={require('../assets/animations/scanning.json')}
                  autoPlay
                  loop
                  style={styles.analyzingAnimation}
                /> */} 
                <Text style={styles.analyzeButtonText}>Analyzing...</Text>
              </View>
            ) : (
              <>
                <Icon name="analytics" size={28} color="#FFFFFF" />
                <View style={styles.analyzeTextContainer}>
                  <Text style={styles.analyzeButtonText}>Analyze Nutrition</Text>
                  <Text style={styles.analyzeButtonSubtext}>Get detailed insights</Text>
                </View>
                <Icon name="chevron-forward" size={24} color="#FFFFFF" />
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderTips = () => (
    <Animated.View 
      style={[
        styles.tipsContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.tipsHeader}>
        <LinearGradient
          colors={['#34D399', '#10B981']}
          style={styles.tipsIconContainer}
        >
          <Icon name="bulb" size={22} color="#FFFFFF" />
        </LinearGradient>
        <View>
          <Text style={[styles.tipsTitle, { color: colors.textPrimary }]}>
            Tips for Best Results
          </Text>
          <Text style={[styles.tipsSubtitle, { color: colors.textSecondary }]}>
            Follow these for accurate analysis
          </Text>
        </View>
      </View>
      
      <View style={styles.tipsGrid}>
        {[
          { icon: 'sunny', text: 'Good lighting', color: '#F59E0B' },
          { icon: 'square', text: 'Plain background', color: '#3B82F6' },
          { icon: 'scan', text: 'Fill the frame', color: '#8B5CF6' },
          { icon: 'eye', text: 'Clear focus', color: '#10B981' },
          { icon: 'restaurant', text: 'Single dish', color: '#EF4444' },
          { icon: 'timer', text: 'Daytime photos', color: '#8B5CF6' },
        ].map((tip, index) => (
          <View key={index} style={styles.tipCard}>
            <View style={[styles.tipIconContainer, { backgroundColor: `${tip.color}15` }]}>
              <Icon name={tip.icon} size={18} color={tip.color} />
            </View>
            <Text style={[styles.tipText, { color: colors.textSecondary }]}>{tip.text}</Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );

  const renderFeatures = () => (
    <Animated.View 
      style={[
        styles.featuresContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        How It Works
      </Text>
      <View style={styles.featuresGrid}>
        <View style={styles.featureCard}>
          <LinearGradient
            colors={['#34D39920', '#10B98110']}
            style={styles.featureIconContainer}
          >
            <Icon name="camera" size={28} color="#10B981" />
          </LinearGradient>
          <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>1. Capture</Text>
          <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
            Take a clear photo of your food
          </Text>
        </View>
        
        <View style={styles.arrowContainer}>
          <Icon name="arrow-forward" size={24} color={colors.textSecondary} />
        </View>

        <View style={styles.featureCard}>
          <LinearGradient
            colors={['#8B5CF620', '#7C3AED10']}
            style={styles.featureIconContainer}
          >
            <Icon name="analytics" size={28} color="#8B5CF6" />
          </LinearGradient>
          <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>2. Analyze</Text>
          <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
            AI analyzes nutrition content
          </Text>
        </View>

        <View style={styles.arrowContainer}>
          <Icon name="arrow-forward" size={24} color={colors.textSecondary} />
        </View>

        <View style={styles.featureCard}>
          <LinearGradient
            colors={['#F59E0B20', '#D9770610']}
            style={styles.featureIconContainer}
          >
            <Icon name="stats-chart" size={28} color="#F59E0B" />
          </LinearGradient>
          <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>3. Track</Text>
          <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
            Log calories & nutrients
          </Text>
        </View>
      </View>
    </Animated.View>
  );

  return (
    <ScreenContainer noPadding>
      <LinearGradient
        colors={['#FFFFFF', '#F8FAFC']}
        style={styles.backgroundGradient}
      >
        <AppHeader 
          title="Food Scanner" 

          rightIcon={{ type: 'vector', name: 'help-circle-outline' }}
          onRightPress={() => Alert.alert(
            'Help',
            '• Take clear, well-lit photos\n• Include only one dish at a time\n• Avoid cluttered backgrounds\n• Fill frame with food'
          )}
        />

        <ScrollView 
          style={styles.container}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hero Section */}
          <Animated.View 
            style={[
              styles.heroSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={['#34D399', '#10B981']}
              style={styles.heroBadge}
            >
              <Text style={styles.heroBadgeText}>AI-POWERED</Text>
            </LinearGradient>
            <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
              Scan Food, Track Nutrition
            </Text>
            <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
              Instant nutritional analysis using advanced AI
            </Text>
          </Animated.View>

          {/* Main Content */}
          {renderImagePreview()}
          {renderActionButtons()}
          {renderAnalyzeButton()}
          {renderFeatures()}
          {renderTips()}

          {/* Stats Footer */}
          <Animated.View 
            style={[
              styles.statsContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>95%</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Accuracy</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>2s</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Scan Time</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>10K+</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Foods</Text>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Nutrition Result Modal */}
        <NutritionResultModal
          visible={showResultModal}
          onClose={() => setShowResultModal(false)}
          nutritionData={mockNutritionData}
          foodImage={selectedImage}
        />
      </LinearGradient>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  backgroundGradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  heroBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    paddingHorizontal: 20,
  },
  imagePreviewContainer: {
    height: 280,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  cameraPlaceholder: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
  },
  placeholderGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  placeholderIconContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  placeholderIconRing: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    top: -14,
    left: -14,
  },
  placeholderTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  placeholderSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  placeholderHint: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  placeholderHintText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  selectedImageWrapper: {
    flex: 1,
    position: 'relative',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  imageTopOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  imageOverlayContent: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageSourceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageSourceText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  clearImageBtn: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  clearImageBtnGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonsContainer: {
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  galleryButton: {
    shadowColor: '#667eea',
  },
  actionButtonGradient: {
    padding: 20,
    alignItems: 'center',
  },
  buttonIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  actionButtonSubtext: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    fontWeight: '500',
  },
  analyzeContainer: {
    marginBottom: 30,
  },
  analyzeButtonWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  analyzeButton: {
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  analyzingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  analyzingAnimation: {
    width: 40,
    height: 40,
  },
  analyzeTextContainer: {
    flex: 1,
  },
  analyzeButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  analyzeButtonSubtext: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    marginTop: 2,
  },
  featuresContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  featuresGrid: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  arrowContainer: {
    paddingHorizontal: 8,
  },
  tipsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 5,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  tipsIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipsTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  tipsSubtitle: {
    fontSize: 14,
  },
  tipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tipCard: {
    width: (CARD_WIDTH - 48 - 24) / 3,
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
  },
  tipIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E2E8F0',
  },
});

export default FoodScannerScreen;