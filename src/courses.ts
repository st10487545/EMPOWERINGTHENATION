// src/components/store/data/courses.ts
export type CourseDuration = '6-month' | '6-week';

export type Course = {
  id: string;
  title: string;
  duration: CourseDuration;
  fee: number;      // in Rands
  purpose: string;
  bullets: string[];
};

export const courses: Course[] = [
  // 6-MONTH (learnerships)
  {
    id: 'first-aid',
    title: 'First Aid',
    duration: '6-month',
    fee: 1500,
    purpose: 'Provide first aid awareness and basic life support.',
    bullets: [
      'Wounds & bleeding',
      'Burns & fractures',
      'Emergency scene management',
      'CPR (Cardio-Pulmonary Resuscitation)',
      'Respiratory distress e.g., choking',
    ],
  },
  {
    id: 'sewing',
    title: 'Sewing',
    duration: '6-month',
    fee: 1500,
    purpose: 'Provide alterations and new garment tailoring services.',
    bullets: [
      'Types of stitches',
      'Threading a sewing machine',
      'Buttons, zips, hems & seams',
      'Alterations',
      'Design & sew new garments',
    ],
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    duration: '6-month',
    fee: 1500,
    purpose: 'Provide landscaping services for new & established gardens.',
    bullets: [
      'Indigenous & exotic plants/trees',
      'Fixed structures (fountains, benches, braai)',
      'Balance of plant shapes & colours',
      'Aesthetics & garden layout',
    ],
  },
  {
    id: 'life-skills',
    title: 'Life Skills',
    duration: '6-month',
    fee: 1500,
    purpose: 'Provide skills to navigate basic life necessities.',
    bullets: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading & writing literacy',
      'Basic numeric literacy',
    ],
  },

  // 6-WEEK (short courses)
  {
    id: 'child-minding',
    title: 'Child Minding',
    duration: '6-week',
    fee: 750,
    purpose: 'Provide basic child & baby care (0–toddler).',
    bullets: [
      'Birth–6 months needs',
      '7–12 months needs',
      'Toddler needs',
      'Educational toys',
    ],
  },
  {
    id: 'cooking',
    title: 'Cooking',
    duration: '6-week',
    fee: 750,
    purpose: 'Prepare & cook nutritious family meals.',
    bullets: [
      'Nutrition basics',
      'Proteins, carbs & vegetables',
      'Meal planning',
      'Tasty, nutritious recipes',
      'Preparation & cooking',
    ],
  },
  {
    id: 'garden-maintenance',
    title: 'Garden Maintenance',
    duration: '6-week',
    fee: 750,
    purpose: 'Provide basic watering, pruning & planting knowledge.',
    bullets: [
      'Water restrictions & plant needs',
      'Pruning & propagation',
      'Planting techniques',
    ],
  },
];
