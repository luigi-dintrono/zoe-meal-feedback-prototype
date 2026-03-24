export interface MealDimension {
  id: string;
  label: string;
  iconName: string;
  rating: 'great' | 'good' | 'moderate' | 'low' | 'minimal';
  ratingLabel: string;
  explanation: string;
}

export interface MealData {
  id: string;
  name: string;
  imageUrl: string;
  timestamp: string;
  mealType: string;
  dimensions: MealDimension[];
}

export interface FeelingOption {
  id: string;
  label: string;
  iconName: string;
}

export interface ContextOption {
  id: string;
  label: string;
}

export interface GuidanceCard {
  title: string;
  body: string;
  iconName: string;
}

export const mockMeal: MealData = {
  id: 'meal-001',
  name: 'Chicken & Avocado Bowl',
  imageUrl: '/images/meal-placeholder.svg',
  timestamp: 'Today, 12:45 PM',
  mealType: 'lunch',
  dimensions: [
    {
      id: 'gut-health',
      label: 'Gut Health',
      iconName: 'Leaf',
      rating: 'great',
      ratingLabel: 'Great',
      explanation:
        'This meal contains fibre-rich vegetables and healthy fats that support a diverse gut microbiome.',
    },
    {
      id: 'plant-diversity',
      label: 'Plant Diversity',
      iconName: 'Flower2',
      rating: 'moderate',
      ratingLabel: 'Moderate',
      explanation:
        'We counted 4 different plant types. Aim for variety across the week rather than every meal.',
    },
    {
      id: 'processing',
      label: 'Processing Level',
      iconName: 'Wheat',
      rating: 'low',
      ratingLabel: 'Low',
      explanation:
        'Most ingredients in this meal are whole or minimally processed — a great foundation.',
    },
  ],
};

export const feelingOptions: FeelingOption[] = [
  { id: 'energised', label: 'Energised', iconName: 'Zap' },
  { id: 'satisfied', label: 'Satisfied', iconName: 'SmilePlus' },
  { id: 'sluggish', label: 'Sluggish', iconName: 'BatteryLow' },
  { id: 'bloated', label: 'Bloated', iconName: 'Cloud' },
];

export const contextOptions: ContextOption[] = [
  { id: 'at-home', label: 'At home' },
  { id: 'on-the-go', label: 'On the go' },
  { id: 'limited-options', label: 'Limited options' },
  { id: 'social-meal', label: 'Social meal' },
  { id: 'rushed', label: 'Rushed' },
];
