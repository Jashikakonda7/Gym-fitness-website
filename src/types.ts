export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  program: string;
  message: string;
  date: string;
  status: 'New' | 'Contacted' | 'Enrolled';
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  isCustom?: boolean;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  imageUrl: string;
  duration: string;
  intensity: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
}

export interface GymFacility {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface PricingPlan {
  id: string;
  name: string;
  price: {
    monthly: number;
    quarterly: number;
    yearly: number;
  };
  features: string[];
  isPopular?: boolean;
}

export interface Transformation {
  id: string;
  name: string;
  beforeImg: string;
  afterImg: string;
  duration: string;
  weightLost?: string;
  weightGained?: string;
  story: string;
}

export interface WorkoutTip {
  id: string;
  title: string;
  category: 'Nutrition' | 'Training' | 'Recovery' | 'Mindset';
  summary: string;
  content: string[];
  readTime: string;
}

export interface Trainer {
  id: string;
  name: string;
  experience: string;
  specialization: string;
  certification: string;
  imageUrl: string;
  socials: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
