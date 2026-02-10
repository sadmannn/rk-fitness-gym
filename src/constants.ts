import { Dumbbell, Users, Activity, HeartPulse, Trophy, Timer } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Classes', href: '#classes' },
  { name: 'Schedule', href: '#schedule' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export const FEATURES = [
  {
    title: 'Exercise Movement',
    description: 'A lot of people gain from customized exercise regimens created by personal trainers or fitness experts.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
    action: 'Learn More'
  },
  {
    title: 'Fitness Methods',
    description: 'Gyms are flexible enough to accommodate people of all fitness levels and tastes, from novices to experts.',
    image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop',
    action: 'Learn More'
  },
  {
    title: 'Success',
    description: 'Instructor-led group fitness programs provide structured exercises in an inspiring environment.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
    action: 'Learn More'
  }
];

export const CLASSES_LIST = [
  {
    id: 'c1',
    name: 'Individual Instruction',
    icon: Users,
    description: 'One-on-one training designed specifically for your body type and fitness goals. Get maximum attention from our elite trainers.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'c2',
    name: 'Boxing Course',
    icon: Activity,
    description: 'High-intensity boxing sessions that build strength, speed, and endurance while teaching real self-defense techniques.',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: 'c3',
    name: 'Cross-Fit Exercise',
    icon: Dumbbell,
    description: 'Functional movements performed at high intensity. This program will push you to your absolute limits.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'c4',
    name: 'Pilates & Yoga',
    icon: HeartPulse,
    description: 'Improve flexibility, balance, and core strength with our restorative yet challenging yoga and pilates sessions.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'c5',
    name: 'Psychoeducation',
    icon: Trophy,
    description: 'Mental resilience training combined with physical endurance. Train your mind to push your body further.',
    image: 'https://images.unsplash.com/photo-1552674605-4694553024c3?q=80&w=2071&auto=format&fit=crop'
  }
];

export const SCHEDULE_DATA = [
  { time: '06:00 - 07:00', mon: 'Fitness Class', tue: 'Yoga', wed: 'Kickboxing', thu: 'Body Pump', fri: 'CrossFit', sat: 'CrossFit PRO', sun: 'Rest' },
  { time: '07:00 - 08:00', mon: 'Yoga', tue: 'Kickboxing', wed: 'Yoga', thu: 'Fitness Class', fri: 'Boot Camp', sat: 'Kickboxing', sun: 'Yoga' },
  { time: '08:00 - 09:00', mon: 'Kickboxing', tue: 'Fitness Class', wed: 'Kickboxing', thu: 'Fitness Class', fri: 'CrossFit PRO', sat: 'Yoga', sun: 'Kickboxing' },
  { time: '09:00 - 10:00', mon: 'Yoga', tue: 'CrossFit PRO', wed: 'Body Pump', thu: 'Fitness Class', fri: 'Yoga', sat: 'CrossFit', sun: 'Kickboxing' },
  { time: '18:00 - 19:00', mon: 'Boxing', tue: 'Cardio', wed: 'CrossFit', thu: 'Power Lifting', fri: 'Boxing', sat: 'Open Gym', sun: 'Rest' },
];

export const PRICING_PLANS = [
  {
    name: 'Essential Plan',
    price: '150',
    features: ['20 Workouts', 'Free shows and lockers', 'Reliable & experienced Team', '5 Days per Week', 'Program for Enhancing'],
    recommended: false
  },
  {
    name: 'Pro Plan',
    price: '250',
    features: ['Unlimited Workouts', 'Free shows and lockers', 'Reliable & experienced Team', '7 Days per Week', 'Personal Nutrition Plan'],
    recommended: true
  },
  {
    name: 'Elite Plan',
    price: '350',
    features: ['Unlimited Workouts', 'All Amenities Access', '1-on-1 Personal Trainer', '24/7 Gym Access', 'Full Health Monitor'],
    recommended: false
  }
];

export const TRAINERS = [
  { name: 'Thomas Millar', role: 'Exercise Trainer', image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Evelyn Stone', role: 'Yoga Trainer', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop' },
  { name: 'Mark Davis', role: 'Gym Trainer', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop' },
  { name: 'Eliana Rich', role: 'Exercise Trainer', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop' },
];

export const BLOGS = [
    { title: "The Top 50 Effective Exercise Advice Tips", date: "12 Jan, 2024", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" },
    { title: "How to maintain your diet during holidays", date: "15 Jan, 2024", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop" },
    { title: "Why cardio is essential for heart health", date: "20 Jan, 2024", image: "https://images.unsplash.com/photo-1538805060512-e21960175dcd?q=80&w=2070&auto=format&fit=crop" }
];