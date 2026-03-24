import type { MealDimension, GuidanceCard } from '@/data/mockData';

interface GuidanceInput {
  feelings: string[];
  eatingContext: string[];
  dimensions: MealDimension[];
}

interface GuidanceResult {
  header: string;
  cards: GuidanceCard[];
}

export function generateGuidance(input: GuidanceInput): GuidanceResult {
  const { feelings, eatingContext, dimensions } = input;
  const hasFeeling = (f: string) => feelings.includes(f);
  const hasContext = (c: string) => eatingContext.includes(c);
  const skipped = feelings.length === 0 && eatingContext.length === 0;

  const cards: GuidanceCard[] = [];
  let header = '';

  // Skipped check-in — give generic dimension-based guidance
  if (skipped) {
    header = 'Here\u2019s what we noticed about your meal';
    const gutDim = dimensions.find((d) => d.id === 'gut-health');
    if (gutDim && (gutDim.rating === 'great' || gutDim.rating === 'good')) {
      cards.push({
        title: 'Strong gut support',
        body: 'The fibre and variety in this meal help nourish your gut microbiome. Meals like this contribute to long-term digestive wellbeing.',
        iconName: 'Leaf',
      });
    }
    const plantDim = dimensions.find((d) => d.id === 'plant-diversity');
    if (plantDim) {
      cards.push({
        title: 'Building plant diversity',
        body: `You\u2019ve included ${plantDim.rating === 'great' ? 'a wide range' : 'some'} plant types in this meal. Each different plant feeds different beneficial bacteria in your gut.`,
        iconName: 'Flower2',
      });
    }
    return { header, cards };
  }

  // Contextual guidance based on combinations
  if (hasFeeling('energised')) {
    header = 'You\u2019re feeling energised \u2014 here\u2019s why';
    cards.push({
      title: 'A meal that works for you',
      body: 'Feeling energised after eating is a great sign your body responded well. The balance of fibre, protein, and healthy fats in this meal supports steady energy levels.',
      iconName: 'Zap',
    });
  } else if (hasFeeling('satisfied')) {
    header = 'Glad this meal hit the spot';
    cards.push({
      title: 'Satisfaction signals',
      body: 'Feeling satisfied without heaviness suggests good portion balance and nutrient variety. Your body is telling you this combination works.',
      iconName: 'SmilePlus',
    });
  } else if (hasFeeling('sluggish')) {
    header = 'Feeling sluggish is useful information';
    cards.push({
      title: 'Understanding sluggishness',
      body: 'Post-meal sluggishness can relate to meal timing, portion size, or specific food combinations. Tracking this pattern over time helps you understand your body\u2019s responses.',
      iconName: 'BatteryLow',
    });
  } else if (hasFeeling('bloated')) {
    header = 'Let\u2019s look at what might be going on';
    cards.push({
      title: 'About bloating',
      body: 'Some bloating after meals is completely normal and often relates to fibre-rich foods doing their job. If it\u2019s persistent, tracking patterns can help identify specific triggers.',
      iconName: 'Cloud',
    });
  }

  // Context-specific cards
  if (hasContext('rushed') || hasContext('limited-options')) {
    cards.push({
      title: 'Making the most of busy moments',
      body: 'Busy days make balanced meals harder \u2014 and that\u2019s okay. When you\u2019re short on time, even small choices like adding a piece of fruit or choosing wholegrain bread make a difference.',
      iconName: 'Clock',
    });
  }

  if (hasContext('social-meal')) {
    cards.push({
      title: 'Food is social too',
      body: 'Eating with others is one of the most important parts of a healthy relationship with food. The social context of a meal matters just as much as what\u2019s on the plate.',
      iconName: 'Users',
    });
  }

  if (hasContext('on-the-go')) {
    cards.push({
      title: 'Eating on the move',
      body: 'When eating on the go, your body may digest differently than when relaxed. If you notice this affects how you feel, try a few slower bites when possible.',
      iconName: 'MapPin',
    });
  }

  // Ensure at least one card
  if (cards.length === 0) {
    header = header || 'Here\u2019s your meal insight';
    cards.push({
      title: 'Every meal is information',
      body: 'Checking in with how you feel helps you build a fuller picture of what works for your body. Over time, these insights become powerful.',
      iconName: 'Lightbulb',
    });
  }

  return { header, cards };
}
