import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  ImageSourcePropType,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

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

interface NutritionResultModalProps {
  visible: boolean;
  onClose: () => void;
  nutritionData: NutritionData | null;
  foodImage: ImageSourcePropType | null;
}

const NutritionResultModal: React.FC<NutritionResultModalProps> = ({ 
  visible, 
  onClose, 
  nutritionData, 
  foodImage 
}) => {
  if (!nutritionData) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Nutrition Analysis</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Food Image */}
            {foodImage && (
              <View style={styles.foodImageContainer}>
                <Image source={foodImage} style={styles.foodImage} resizeMode="cover" />
                <LinearGradient
                  colors={['rgba(0,0,0,0.6)', 'transparent']}
                  style={styles.imageOverlay}
                >
                  <Text style={styles.foodName}>{nutritionData.foodName}</Text>
                  <Text style={styles.servingSize}>{nutritionData.servingSize}</Text>
                </LinearGradient>
              </View>
            )}

            {/* Nutrition Summary */}
            <View style={styles.summarySection}>
              <Text style={styles.sectionTitle}>Nutrition Summary</Text>
              <View style={styles.summaryGrid}>
                <View style={styles.summaryItem}>
                  <Text style={[styles.summaryValue, { color: '#EF4444' }]}>
                    {nutritionData.calories}
                  </Text>
                  <Text style={styles.summaryLabel}>Calories</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                  <Text style={[styles.summaryValue, { color: '#3B82F6' }]}>
                    {nutritionData.protein}g
                  </Text>
                  <Text style={styles.summaryLabel}>Protein</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                  <Text style={[styles.summaryValue, { color: '#10B981' }]}>
                    {nutritionData.carbs}g
                  </Text>
                  <Text style={styles.summaryLabel}>Carbs</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                  <Text style={[styles.summaryValue, { color: '#F59E0B' }]}>
                    {nutritionData.fat}g
                  </Text>
                  <Text style={styles.summaryLabel}>Fat</Text>
                </View>
              </View>
            </View>

            {/* Detailed Nutrition */}
            <View style={styles.detailedSection}>
              <Text style={styles.sectionTitle}>Detailed Information</Text>
              
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Icon name="flame-outline" size={20} color="#EF4444" />
                  <Text style={styles.detailLabel}>Calories</Text>
                  <Text style={styles.detailValue}>{nutritionData.calories} kcal</Text>
                </View>
                <View style={styles.detailItem}>
                  <Icon name="barbell-outline" size={20} color="#3B82F6" />
                  <Text style={styles.detailLabel}>Protein</Text>
                  <Text style={styles.detailValue}>{nutritionData.protein}g</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Icon name="nutrition-outline" size={20} color="#10B981" />
                  <Text style={styles.detailLabel}>Carbs</Text>
                  <Text style={styles.detailValue}>{nutritionData.carbs}g</Text>
                </View>
                <View style={styles.detailItem}>
                  <Icon name="water-outline" size={20} color="#F59E0B" />
                  <Text style={styles.detailLabel}>Fat</Text>
                  <Text style={styles.detailValue}>{nutritionData.fat}g</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Icon name="leaf-outline" size={20} color="#22C55E" />
                  <Text style={styles.detailLabel}>Fiber</Text>
                  <Text style={styles.detailValue}>{nutritionData.fiber}g</Text>
                </View>
                <View style={styles.detailItem}>
                  <Icon name="cube-outline" size={20} color="#EC4899" />
                  <Text style={styles.detailLabel}>Sugar</Text>
                  <Text style={styles.detailValue}>{nutritionData.sugar}g</Text>
                </View>
              </View>
            </View>

            {/* Ingredients */}
            {nutritionData.ingredients && nutritionData.ingredients.length > 0 && (
              <View style={styles.ingredientsSection}>
                <Text style={styles.sectionTitle}>Detected Ingredients</Text>
                <View style={styles.ingredientsList}>
                  {nutritionData.ingredients.map((ingredient: string, index: number) => (
                    <View key={index} style={styles.ingredientItem}>
                      <Icon name="checkmark-circle" size={16} color="#10B981" />
                      <Text style={styles.ingredientText}>{ingredient}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.saveButton}>
                <Icon name="save-outline" size={20} color="#FFFFFF" />
                <Text style={styles.saveButtonText}>Save to Log</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.shareButton}>
                <Icon name="share-outline" size={20} color="#3B82F6" />
                <Text style={styles.shareButtonText}>Share</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
  },
  closeButton: {
    padding: 8,
  },
  foodImageContainer: {
    height: 180,
    borderRadius: 16,
    margin: 20,
    marginTop: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  foodImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  foodName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  servingSize: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
  },
  summarySection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 8,
  },
  detailedSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  detailItem: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  detailLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  ingredientsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  ingredientsList: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  ingredientText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#475569',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  saveButton: {
    flex: 2,
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  shareButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  shareButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NutritionResultModal;