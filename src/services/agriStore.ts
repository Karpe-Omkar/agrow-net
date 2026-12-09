export type UserRole = "FARMER" | "EXPERT" | "ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  location: string;
  avatar?: string;
  specialization?: string;
  experienceYears?: number;
  rating?: number;
  solvedCount?: number;
}

export interface MedicineRecommendation {
  name: string;
  type: "ORGANIC" | "CHEMICAL";
  dosage: string;
  applicationMode: string;
  frequency: string;
}

export interface ExpertSolution {
  id: string;
  expertId: string;
  expertName: string;
  expertTitle: string;
  expertAvatar: string;
  diagnosis: string;
  treatmentPlan: string;
  recommendedMedicines: MedicineRecommendation[];
  preventiveMeasures: string[];
  answeredAt: string;
  farmerRating?: number;
  farmerFeedback?: string;
}

export interface QuestionComment {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  message: string;
  createdAt: string;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  cropType: string;
  category: "PEST_AND_DISEASE" | "SOIL_AND_NUTRIENTS" | "IRRIGATION" | "WEATHER_DAMAGE" | "SEEDS_AND_SOWING";
  symptoms: string[];
  urgency: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  imageUrl?: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  farmerPhone?: string;
  createdAt: string;
  status: "OPEN" | "UNDER_REVIEW" | "ANSWERED" | "RESOLVED";
  solution?: ExpertSolution;
  comments: QuestionComment[];
}

export interface EmailOTPRecord {
  id: string;
  email: string;
  otp: string;
  subject: string;
  sentAt: string;
  expiresAt: string;
  purpose: "PASSWORD_RESET" | "REGISTRATION";
  used: boolean;
}

// Preset demo users
export const DEMO_USERS: Record<string, User> = {
  farmer: {
    id: "user-farmer-1",
    name: "Rameshwar Patil",
    email: "ramesh.farmer@agrownet.org",
    phone: "+91 98231 44521",
    role: "FARMER",
    location: "Nashik, Maharashtra",
    avatar: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=150&auto=format&fit=crop&q=80",
  },
  expert1: {
    id: "user-expert-1",
    name: "Dr. Sunita Deshmukh",
    email: "dr.sunita@agrownet.org",
    phone: "+91 94220 88192",
    role: "EXPERT",
    location: "Indian Agricultural Research Institute",
    specialization: "Plant Pathology & Integrated Pest Mgmt",
    experienceYears: 14,
    rating: 4.9,
    solvedCount: 342,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
  },
  expert2: {
    id: "user-expert-2",
    name: "Prof. Arvind Rao",
    email: "prof.arvind@agrownet.org",
    phone: "+91 91580 33412",
    role: "EXPERT",
    location: "State Agricultural University",
    specialization: "Soil Microbiology & Crop Nutrition",
    experienceYears: 18,
    rating: 4.8,
    solvedCount: 489,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
};

const INITIAL_QUESTIONS: Question[] = [
  {
    id: "Q-101",
    title: "Severe yellowing and curling of Tomato leaves in 4-acre plot",
    description: "Our 45-day-old tomato crop has sudden yellowing along the margins, and new apical leaves are curling upwards into cup shapes. Plant growth has severely stunted, and flower buds are shedding before fruit set.",
    cropType: "Tomato (Solanum lycopersicum)",
    category: "PEST_AND_DISEASE",
    symptoms: ["Upward Leaf Curling", "Interveinal Chlorosis", "Stunted Growth", "Flower Drop"],
    urgency: "HIGH",
    imageUrl: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800&auto=format&fit=crop&q=80",
    farmerId: "user-farmer-1",
    farmerName: "Rameshwar Patil",
    farmerLocation: "Nashik, Maharashtra",
    farmerPhone: "+91 98231 44521",
    createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    status: "ANSWERED",
    solution: {
      id: "SOL-101",
      expertId: "user-expert-1",
      expertName: "Dr. Sunita Deshmukh",
      expertTitle: "Senior Plant Pathologist, IARI",
      expertAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      diagnosis: "Tomato Leaf Curl New Delhi Virus (ToLCNDV) transmitted by Silverleaf Whitefly (Bemisia tabaci). High relative humidity combined with rising temperature has multiplied the vector population.",
      treatmentPlan: "Immediate vector suppression is critical. Uproot and burn heavily infected symptomatic plants to break inoculum load. Apply yellow sticky traps (15-20 per acre) and execute a systemic insecticide rotation.",
      recommendedMedicines: [
        {
          name: "Neem Oil 10,000 PPM (Azadirachtin)",
          type: "ORGANIC",
          dosage: "3 ml per Liter of water",
          applicationMode: "Foliar Spray on leaf undersides",
          frequency: "Every 4 days in evening",
        },
        {
          name: "Diafenthiuron 50% WP (Pegasus)",
          type: "CHEMICAL",
          dosage: "1.25 g per Liter of water",
          applicationMode: "Thorough canopy spray",
          frequency: "Single application, rotate after 7 days with Spiromesifen",
        },
      ],
      preventiveMeasures: [
        "Install 40-mesh insect-proof nylon netting around nursery seedbeds",
        "Avoid planting near old cucurbit or cotton fields that harbor whitefly colonies",
        "Spray micronutrient mixture (Zinc + Boron 0.2%) to induce systemic acquired resistance",
      ],
      answeredAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      farmerRating: 5,
      farmerFeedback: "Dr. Sunita's remedy saved my field. Whitefly count dropped by 80% within 3 days of spraying!",
    },
    comments: [
      {
        id: "c-1",
        authorId: "user-farmer-1",
        authorName: "Rameshwar Patil",
        authorRole: "FARMER",
        message: "Thank you Dr. Deshmukh. Should I spray Diafenthiuron during direct sunlight or late afternoon?",
        createdAt: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
      },
      {
        id: "c-2",
        authorId: "user-expert-1",
        authorName: "Dr. Sunita Deshmukh",
        authorRole: "EXPERT",
        message: "Always late afternoon (after 4:30 PM). This avoids phototoxicity on tomato foliage and targets active whitefly adults resting under leaves.",
        createdAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    id: "Q-102",
    title: "Cotton squares falling off and black spot rings on bolls",
    description: "Noticing premature shedding of cotton floral buds (squares). Bolls that opened show sunken brownish-black necrotic lesions with concentric rings. Approximately 25% of the acreage is showing symptoms after heavy rainfall last week.",
    cropType: "Bt-Cotton (Gossypium hirsutum)",
    category: "PEST_AND_DISEASE",
    symptoms: ["Boll Rot Lesions", "Premature Square Dropping", "Necrotic Leaf Spots"],
    urgency: "CRITICAL",
    imageUrl: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=800&auto=format&fit=crop&q=80",
    farmerId: "user-farmer-2",
    farmerName: "Baldev Singh",
    farmerLocation: "Bathinda, Punjab",
    farmerPhone: "+91 97112 00984",
    createdAt: new Date(Date.now() - 14 * 3600 * 1000).toISOString(),
    status: "OPEN",
    comments: [],
  },
  {
    id: "Q-103",
    title: "Basal stalk lodging and chlorotic leaf striping in Maize field",
    description: "Lower internodes of sweet corn are turning water-soaked and soft. A foul odor is emanating from split stems. Leaves show bleached longitudinal stripes between main veins.",
    cropType: "Maize / Corn (Zea mays)",
    category: "SOIL_AND_NUTRIENTS",
    symptoms: ["Stem Soft Rot", "Foul Odor", "Interveinal Bleaching", "Lodging"],
    urgency: "HIGH",
    imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=800&auto=format&fit=crop&q=80",
    farmerId: "user-farmer-3",
    farmerName: "Kavita Reddy",
    farmerLocation: "Guntur, Andhra Pradesh",
    farmerPhone: "+91 88921 55670",
    createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    status: "UNDER_REVIEW",
    comments: [],
  },
  {
    id: "Q-104",
    title: "Organic bio-fertilizer schedule for Basmati Rice tillering stage",
    description: "We are converting 10 acres of paddy to certified organic production. Currently 25 days after transplanting. We need a zero-chemical recommendation to maximize panicle count and root elongation without synthetic urea.",
    cropType: "Basmati Rice (Oryza sativa)",
    category: "SOIL_AND_NUTRIENTS",
    symptoms: ["Slow Tillering", "Pale Green Canopy"],
    urgency: "MEDIUM",
    imageUrl: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?w=800&auto=format&fit=crop&q=80",
    farmerId: "user-farmer-4",
    farmerName: "Harpreet Brar",
    farmerLocation: "Karnal, Haryana",
    farmerPhone: "+91 94160 12389",
    createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    status: "ANSWERED",
    solution: {
      id: "SOL-104",
      expertId: "user-expert-2",
      expertName: "Prof. Arvind Rao",
      expertTitle: "Professor of Soil Microbiology, SAU",
      expertAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      diagnosis: "Nitrogen lag during active tillering phase due to slower microbial mineralization in flooded paddy soil. Organic tillering booster required.",
      treatmentPlan: "Incorporate liquid Jeevamrit fermented bio-slurry alongside Azospirillum bio-inoculants into standing flood water at 5-day intervals.",
      recommendedMedicines: [
        {
          name: "Enriched Jeevamrit (Cow dung + Urine + Jaggery + Pulse flour)",
          type: "ORGANIC",
          dosage: "200 Liters per Acre",
          applicationMode: "Apply with irrigation flood stream",
          frequency: "Twice between day 25 and day 40",
        },
        {
          name: "Azospirillum brasilense + PSB consortia",
          type: "ORGANIC",
          dosage: "2 Liters per Acre mixed with 50kg farmyard manure",
          applicationMode: "Broadcasting over moist soil",
          frequency: "Single application immediately",
        },
      ],
      preventiveMeasures: [
        "Maintain water level at shallow 2-3 cm during tillering to promote solar soil heating and aeration",
        "Avoid continuous inundation; practice alternate wetting and drying (AWD)",
      ],
      answeredAt: new Date(Date.now() - 30 * 3600 * 1000).toISOString(),
      farmerRating: 5,
      farmerFeedback: "Excellent organic protocol. Tillers increased from 11 to 24 per hill within 10 days!",
    },
    comments: [],
  },
];

const STORAGE_KEYS = {
  CURRENT_USER: "agrownet_current_user",
  JWT_TOKEN: "agrownet_jwt_token",
  QUESTIONS: "agrownet_questions_v1",
  EMAIL_OTP_LOGS: "agrownet_email_otp_logs",
};

export class AgriStore {
  static getCurrentUser(): User {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        // fallback
      }
    }
    return DEMO_USERS.farmer;
  }

  static setCurrentUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    // Generate simulated JWT
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(
      JSON.stringify({
        sub: user.email,
        id: user.id,
        role: user.role,
        name: user.name,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 86400,
      })
    );
    const signature = "c3ByaW5nYm9vdF9qd3Rfc2VjcmV0X2tleV8yMDI2";
    localStorage.setItem(STORAGE_KEYS.JWT_TOKEN, `${header}.${payload}.${signature}`);
  }

  static getJwtToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.JWT_TOKEN);
  }

  static getQuestions(): Question[] {
    const raw = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        // fallback
      }
    }
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(INITIAL_QUESTIONS));
    return INITIAL_QUESTIONS;
  }

  static saveQuestions(questions: Question[]): void {
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
  }

  static addQuestion(newQ: Omit<Question, "id" | "createdAt" | "status" | "comments">): Question {
    const questions = this.getQuestions();
    const question: Question = {
      ...newQ,
      id: `Q-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      status: "OPEN",
      comments: [],
    };
    questions.unshift(question);
    this.saveQuestions(questions);
    return question;
  }

  static submitSolution(questionId: string, solutionData: Omit<ExpertSolution, "id" | "answeredAt">): Question | null {
    const questions = this.getQuestions();
    const index = questions.findIndex((q) => q.id === questionId);
    if (index === -1) return null;

    const solution: ExpertSolution = {
      ...solutionData,
      id: `SOL-${Date.now().toString().slice(-4)}`,
      answeredAt: new Date().toISOString(),
    };

    questions[index] = {
      ...questions[index],
      status: "ANSWERED",
      solution,
    };

    this.saveQuestions(questions);
    return questions[index];
  }

  static addComment(questionId: string, author: User, message: string): QuestionComment | null {
    const questions = this.getQuestions();
    const index = questions.findIndex((q) => q.id === questionId);
    if (index === -1) return null;

    const comment: QuestionComment = {
      id: `c-${Date.now().toString().slice(-4)}`,
      authorId: author.id,
      authorName: author.name,
      authorRole: author.role,
      message,
      createdAt: new Date().toISOString(),
    };

    if (!questions[index].comments) {
      questions[index].comments = [];
    }
    questions[index].comments.push(comment);
    this.saveQuestions(questions);
    return comment;
  }

  static rateSolution(questionId: string, rating: number, feedback?: string): void {
    const questions = this.getQuestions();
    const index = questions.findIndex((q) => q.id === questionId);
    if (index !== -1 && questions[index].solution) {
      questions[index].solution!.farmerRating = rating;
      if (feedback) {
        questions[index].solution!.farmerFeedback = feedback;
      }
      questions[index].status = "RESOLVED";
      this.saveQuestions(questions);
    }
  }

  // Email OTP Simulation (Matches user's EMAIL_SETUP_GUIDE.md specification)
  static getEmailLogs(): EmailOTPRecord[] {
    const raw = localStorage.getItem(STORAGE_KEYS.EMAIL_OTP_LOGS);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        // fallback
      }
    }
    return [];
  }

  static sendOtpEmail(email: string, purpose: "PASSWORD_RESET" | "REGISTRATION" = "PASSWORD_RESET"): EmailOTPRecord {
    // Generate cryptographically realistic 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const logs = this.getEmailLogs();
    const record: EmailOTPRecord = {
      id: `mail-${Date.now()}`,
      email,
      otp,
      subject: purpose === "PASSWORD_RESET" ? "AgrowNet - Password Reset OTP" : "AgrowNet - Welcome & Verify Email",
      sentAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes expiry
      purpose,
      used: false,
    };
    logs.unshift(record);
    localStorage.setItem(STORAGE_KEYS.EMAIL_OTP_LOGS, JSON.stringify(logs.slice(0, 15)));
    return record;
  }

  static verifyOtp(email: string, enteredOtp: string): { valid: boolean; resetToken?: string; message: string } {
    const logs = this.getEmailLogs();
    const found = logs.find(
      (l) => l.email.toLowerCase() === email.toLowerCase() && l.otp === enteredOtp.trim() && !l.used
    );

    if (!found) {
      return { valid: false, message: "Invalid or expired OTP. Please check the code or request a new one." };
    }

    if (new Date(found.expiresAt).getTime() < Date.now()) {
      return { valid: false, message: "This OTP has expired (validity was 10 minutes). Please request a fresh code." };
    }

    // Mark as used
    found.used = true;
    localStorage.setItem(STORAGE_KEYS.EMAIL_OTP_LOGS, JSON.stringify(logs));

    // Generate reset JWT token
    const resetToken = btoa(JSON.stringify({ email, type: "RESET_TOKEN", exp: Date.now() + 600000 }));
    return {
      valid: true,
      resetToken,
      message: "OTP verified successfully. You can now set your new password.",
    };
  }

  static resetDatabase(): void {
    localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
    localStorage.removeItem(STORAGE_KEYS.EMAIL_OTP_LOGS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.JWT_TOKEN);
  }
}
