import { Program, GymFacility, PricingPlan, Transformation, WorkoutTip, Trainer, FAQ, Review } from '../types';

export const BUSINESS_DETAILS = {
  name: "The Kings Gym",
  category: "Gym & Fitness Centre",
  location: "Palakollu, West Godavari District, Andhra Pradesh, India",
  rating: 4.8,
  reviewCount: 73,
  landmark: "Near Aditya Junior College, Palakollu",
  phone: "+91 98765 43210", // Elegant standard format placeholder
  whatsapp: "+919876543210",
  email: "info@thekingsgym.com",
  timings: "5:00 AM - 10:00 AM, 4:00 PM - 9:00 PM (Daily)",
  address: "Kings Gym Street, Near Aditya Junior College, Palakollu, West Godavari, Andhra Pradesh, 534260",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3824.712613583279!2d81.7225139!3d16.52187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37fafbaaaaaaab%3A0x7d632eb7a1e04130!2sPalakollu%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const CHOOSE_US_REASONS = [
  {
    title: "Certified Trainers",
    description: "Get personalized training under elite coaches focused on injury prevention and peak performance.",
    icon: "Award"
  },
  {
    title: "Modern Equipment",
    description: "Train on cutting-edge imported resistance machines, biomechanically correct setups, and full free weights.",
    icon: "Dumbbell"
  },
  {
    title: "Personal Guidance",
    description: "Every member gets basic posture checks, personalized warmups, and progression plans.",
    icon: "UserCheck"
  },
  {
    title: "Affordable Memberships",
    description: "Get world-class facility access, guidance, and premium locker services without burning a hole in your pocket.",
    icon: "Percent"
  },
  {
    title: "Cardio & Strength Zones",
    description: "Dedicated spaces optimized for intense weightlifting, HIIT sessions, and cardio conditioning.",
    icon: "Heart"
  },
  {
    title: "Clean & Safe Spaces",
    description: "Rigorous daily sanitization of all benches, dumbbells, lockers, and washrooms.",
    icon: "Sparkles"
  }
];

export const PROGRAMS: Program[] = [
  {
    id: "weight-loss",
    title: "Weight Loss Program",
    description: "High-intensity calorie burning routines paired with custom diet strategies to shed fat while sustaining strength.",
    icon: "TrendingDown",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600",
    duration: "12 Weeks",
    intensity: "Intermediate"
  },
  {
    id: "muscle-building",
    title: "Muscle Building",
    description: "Hypertrophy-focused training templates optimized for packing on dense muscle tissue and establishing proper symmetry.",
    icon: "Zap",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600",
    duration: "16 Weeks",
    intensity: "Advanced"
  },
  {
    id: "strength-training",
    title: "Strength Training",
    description: "Focus on compound power movements (squat, bench press, deadlift) to elevate raw muscle recruitment and bone density.",
    icon: "Shield",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600",
    duration: "8 Weeks",
    intensity: "Advanced"
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description: "1-on-1 coaching with customized nutrition plans, posture-correction exercises, and rigorous weekly monitoring.",
    icon: "UserCheck",
    imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600",
    duration: "Flexible",
    intensity: "All Levels"
  },
  {
    id: "cardio-functional",
    title: "Cardio & HIIT",
    description: "Engineered to increase VO2 max, enhance cardiac efficiency, and spark post-workout metabolic afterburn.",
    icon: "Heart",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600",
    duration: "Ongoing",
    intensity: "Intermediate"
  },
  {
    id: "womens-fitness",
    title: "Women's Fitness",
    description: "Empowering training regimens covering strength, core development, glute building, and dynamic functional exercises.",
    icon: "Smile",
    imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600",
    duration: "Ongoing",
    intensity: "All Levels"
  }
];

export const FACILITIES: GymFacility[] = [
  {
    id: "ac",
    title: "Fully Air Conditioned",
    description: "Stay cool and comfortable even during peak summer workouts with commercial climate control.",
    icon: "Wind"
  },
  {
    id: "imported-equip",
    title: "Latest Imported Equipment",
    description: "Biomechanically accurate international resistance units and high-capacity olympic racks.",
    icon: "Dumbbell"
  },
  {
    id: "lockers",
    title: "Locker Facility",
    description: "Safely secure your bags, accessories, and valuables during your training session.",
    icon: "Lock"
  },
  {
    id: "changing-washrooms",
    title: "Changing Rooms & Washrooms",
    description: "Pristine, hygienic, separated private changing zones and clean washroom facilities.",
    icon: "Smile"
  },
  {
    id: "purified-water",
    title: "Purified Water station",
    description: "Free unlimited chilled and filtered reverse osmosis drinking water to keep you hydrated.",
    icon: "Droplet"
  },
  {
    id: "parking-space",
    title: "Ample Dedicated Parking",
    description: "Stress-free vehicle parking area for bicycles, motorcycles, and member cars.",
    icon: "Car"
  },
  {
    id: "music-system",
    title: "Pro Sound Music System",
    description: "Surround speakers with heart-pumping workout playlists to keep your adrenaline spiking.",
    icon: "Music"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    name: "Basic Plan",
    price: {
      monthly: 1200,
      quarterly: 3200,
      yearly: 10000
    },
    features: [
      "Access to Gym Floor",
      "Standard Strength & Free Weight Zones",
      "Cardio Area Access",
      "Pristine Locker & Changing Rooms",
      "RO Purified Water Hydration",
      "Certified Floor Trainer Guidance"
    ]
  },
  {
    id: "standard",
    name: "Standard Plan",
    price: {
      monthly: 1800,
      quarterly: 4800,
      yearly: 15000
    },
    features: [
      "Everything in Basic Plan",
      "Customized Basic Diet Plan",
      "Monthly BMI & Body Fat Assessment",
      "Functional Workout Zone Access",
      "Peak Hours Reserved Access",
      "Posture Correction Protocols"
    ],
    isPopular: true
  },
  {
    id: "premium",
    name: "Premium Coach Plan",
    price: {
      monthly: 4000,
      quarterly: 10500,
      yearly: 32000
    },
    features: [
      "Everything in Standard Plan",
      "Dedicated Personal Trainer (12 Sessions/mo)",
      "Weekly Custom Bio-Individual Macro Plan",
      "Premium Supplementation Consultation",
      "WhatsApp Support Group with Coach",
      "Priority Machine & Free weights reservation",
      "Complimentary Kings Gym Shaker Bottle"
    ]
  }
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "member-1",
    name: "Ravi Kumar",
    beforeImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400", // Representative face/portrait or physique
    afterImg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    duration: "6 Months",
    weightLost: "18 kg",
    story: "Ravi came in with persistent lower back pain and 94 kg weight. Under our functional resistance plan, he dropped 18 kg fat and restored full core endurance!"
  },
  {
    id: "member-2",
    name: "Siri Latha",
    beforeImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    afterImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
    duration: "4 Months",
    weightLost: "11 kg",
    story: "Siri wanted to build muscular strength and tone up for her wedding. Combining lifting 3x a week with protein macro tracking, she totally transformed her confidence."
  },
  {
    id: "member-3",
    name: "Anand Verma",
    beforeImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    afterImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400", // Placeholder but beautiful
    duration: "8 Months",
    weightGained: "9 kg (Muscle)",
    story: "Anand struggled with a high metabolic speed and couldn't pack on weight. We designed a progressive hypertrophy protocol with a caloric surplus diet, helping him gain 9 kg of lean mass."
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "trainer-1",
    name: "Coach Arjun Dev",
    experience: "8+ Years",
    specialization: "Hypertrophy Specialist & Bodybuilding Coach",
    certification: "IFBB Pro Certified, K11 Fitness Academy Gold Medalist",
    imageUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400",
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com"
    }
  },
  {
    id: "trainer-2",
    name: "Coach Sneha Roy",
    experience: "5+ Years",
    specialization: "Female Physique Recomposition & Dietetics Specialist",
    certification: "ACE Personal Trainer Certification, NESTA Sports Nutritionist",
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com"
    }
  },
  {
    id: "trainer-3",
    name: "Coach K. Prasad",
    experience: "6+ Years",
    specialization: "Powerlifting Coach & Structural Mobility expert",
    certification: "National Level Powerlifter, Classic Strength Academy Certified",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400",
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com"
    }
  }
];

export const FAQ_ITEMS: FAQ[] = [
  {
    id: "faq-1",
    question: "What are the timings of The Kings Gym?",
    answer: "We open early at 5:00 AM to 10:00 AM in the morning and 4:00 PM to 9:00 PM in the evening, daily. This fits perfectly for college students, early-rising fitness enthusiasts, and working professionals."
  },
  {
    id: "faq-2",
    question: "Is personal coaching available and included in memberships?",
    answer: "Certified floor trainers are always available to guide you on safe lifting posture and workout schedules for free. If you require dedicated 1-on-1 focus, custom meal prep sheets, and private weekly reviews, we highly recommend our 'Premium Coach Plan'."
  },
  {
    id: "faq-3",
    question: "Is there a ladies' changing locker and is the environment comfortable?",
    answer: "Absolutely! We focus deeply on mutual respect, hygiene, and absolute security. We have separate locker systems, changing rooms, and pristine clean private washrooms. Many female college students and homemakers train here happily."
  },
  {
    id: "faq-4",
    question: "Do you offer diet advice and general customized supplement coaching?",
    answer: "Yes, our trainers are certified in sport nutrition. Standard and Premium plans include customized bio-individual macro charts detailing recommended protein, carb, and healthy fat sources, alongside safe, evidence-based supplement advice."
  },
  {
    id: "faq-5",
    question: "Is there a parking space near Aditya Junior College?",
    answer: "Yes! The gym is conveniently located near Aditya Junior College, Palakollu, and includes a private parking zone. You can safely park your high-end cycles, motorcycles, or family cars without blocking local traffic."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Sai Krishna",
    rating: 5,
    comment: "Undoubtedly the best gym in Palakollu. Brand new imported equipment, fully central A/C works great even in summers. Coach Arjun helped me structure a scientific squat technique. Highly recommended!",
    date: "2026-05-14"
  },
  {
    id: "rev-2",
    name: "Likhitha Reddy",
    rating: 5,
    comment: "Super clean and perfectly maintained environment for girls. Trainers are exceptionally professional and check your posture continuously. The RO water is super chilled, and parking space is massive.",
    date: "2026-06-02"
  },
  {
    id: "rev-3",
    name: "Naveen G.",
    rating: 5,
    comment: "Best pricing packages! Joined the quarterly standard plan, and the diet tracking sheet given by Sneha Ma'am helped me lose 5kg in 1.5 months. Value for money is 10/10.",
    date: "2026-06-18"
  },
  {
    id: "rev-4",
    name: "M. Ramakrishna",
    rating: 4,
    comment: "Solid sound system, powerful motivation, and spacious dumbbell rack setup up to 40kg! Only gets slightly crowded in the 6 PM - 8 PM peak slot but everybody is friendly and co-operative.",
    date: "2026-06-25"
  }
];

export const WORKOUT_TIPS: WorkoutTip[] = [
  {
    id: "tip-1",
    title: "How to Build a High-Protein Diet on an Indian Budget",
    category: "Nutrition",
    summary: "Discover cost-effective, high-yield vegetarian and non-vegetarian protein sources available in local West Godavari markets.",
    readTime: "4 min read",
    content: [
      "Protein is essential for muscle reconstruction and metabolic speed. You do not need expensive imported powders to reach your fitness goals.",
      "Key Vegetarian Sources: Low-fat Paneer (18g protein per 100g), Soya chunks (52g protein per 100g - keep under 50g daily), Greek curd/yogurt, and local whole Moong dal.",
      "Key Non-Vegetarian Sources: Farm fresh whole eggs (6g protein per egg) and lean boneless chicken breast (25-30g protein per 100g) sourced locally in Palakollu.",
      "Aim for 1.2g to 1.8g of protein per kilogram of bodyweight based on your daily training output."
    ]
  },
  {
    id: "tip-2",
    title: "The Ultimate Strength Guide for Absolute Gym Beginners",
    category: "Training",
    summary: "Learn the foundational compound lifts and structure your first week at Kings Gym without injury.",
    readTime: "5 min read",
    content: [
      "Avoid the urge to lift extremely heavy weights on Day 1. Your primary target is building mind-muscle pathways and connective tissue strength.",
      "Master the Big Three: Spend your first fortnight with our trainers learning the mechanics of Goblet Squats, Lat Pulldowns, and Romanian Deadlifts using empty bars or dumbbells.",
      "Train 3-4 days a week with a day of full rest in-between to allow muscle protein synthesis to rebuild micro-tears.",
      "Log your weights: Keep a simple note of your sets and reps. Adding even 1 extra repetition is progressive overload!"
    ]
  },
  {
    id: "tip-3",
    title: "Understanding Hypertrophy vs. Raw Powerlifting Strength",
    category: "Training",
    summary: "Which rep ranges and volume loads actually match your physical target?",
    readTime: "3 min read",
    content: [
      "Hypertrophy (Muscle Growth): Typically achieved in the 6 to 12 repetition range using moderate weight loads, aiming for 10-20 working sets per muscle group per week.",
      "Raw Strength (Power): Best trained in the 1 to 5 repetition range using heavy weight loads (85%+ of your 1-Rep-Max), focusing on neurological coordination.",
      "At Kings Gym, we design customized hybrid schedules incorporating both strength compounds and high-volume machine pumps for maximum aesthetic shape."
    ]
  }
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    category: "Gym Interior",
    title: "Elite Dumbbell Arena",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-2",
    category: "Equipment",
    title: "Imported Power Cage & Squat Racks",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-3",
    category: "Workout Sessions",
    title: "High Intensity Group Fitness Training",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-4",
    category: "Equipment",
    title: "Premium Cardio Row & Treadmill Section",
    imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-5",
    category: "Gym Interior",
    title: "Spacious Free Weight Lifting Arena",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-6",
    category: "Transformation Photos",
    title: "Elite Member Performance & Shape",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
  }
];
