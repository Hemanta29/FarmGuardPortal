export interface Farm {
  id: string;
  name: string;
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
  };
  type: string;
  size: string;
  established: string;
  license: string;
  owner: string;
  animals: {
    cattle: number;
    goats: number;
    sheep: number;
    poultry: number;
  };
  totalAnimals: number;
  complianceScore: number;
  lastInspection: string;
  certifications: string[];
  contact: {
    phone: string;
    email: string;
  };
  image?: string;
}

export interface Animal {
  id: string;
  farmId: string;
  name: string;
  type: 'Cattle' | 'Goat' | 'Sheep' | 'Poultry';
  breed: string;
  age: string;
  weight: number;
  gender: 'Male' | 'Female';
  birthDate: string;
  qrCode: string;
  rfidTag: string;
  status: 'Active' | 'Inactive' | 'Quarantine';
  healthStatus: 'Healthy' | 'Sick' | 'Under Treatment' | 'Recovery';
  lastTreatment?: string;
  complianceStatus: 'Safe' | 'Withdrawal' | 'Violation';
  withdrawalDate?: string;
  milkProduction?: {
    daily: number;
    monthly: number;
    lactationCycle: number;
  };
  vaccinations: Array<{
    vaccine: string;
    date: string;
    nextDue: string;
  }>;
  treatments: string[];
  image?: string;
}

export interface Treatment {
  id: string;
  animalId: string;
  farmId: string;
  date: string;
  drugName: string;
  drugId: string;
  dosage: string;
  route: string;
  duration: string;
  frequency: string;
  reason: string;
  symptoms: string[];
  veterinarian: {
    id: string;
    name: string;
    license: string;
  };
  withdrawalPeriod: number;
  safeDate: string;
  complianceStatus: 'Pending' | 'Ongoing' | 'Completed' | 'Violation';
  cost: number;
  notes: string;
  followUpDate?: string;
  images: string[];
  approved: boolean;
  blockchainHash?: string;
}

export interface Drug {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  mrlLimit: number;
  unit: string;
  withdrawalPeriods: {
    cattle: { milk: number; meat: number; eggs?: number };
    goats: { milk: number; meat: number; eggs?: number };
    poultry: { eggs: number; meat: number; milk?: number };
  };
  dosageRange: {
    cattle: { min: number; max: number; unit: string };
    goats: { min: number; max: number; unit: string };
    poultry: { min: number; max: number; unit: string };
  };
  sideEffects: string[];
  contraindications: string[];
  storage: string;
  price: number;
  prescriptionRequired: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'farmer' | 'veterinarian' | 'regulator';
  avatar?: string;
  phone: string;
  farms: string[];
  joinDate: string;
  lastLogin: string;
}

export const mockUsers: User[] = [
  {
    id: 'user001',
    name: 'Rajesh Kumar',
    email: 'rajesh@greenvalley.com',
    role: 'farmer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100',
    phone: '+91 9876543210',
    farms: ['farm001'],
    joinDate: '2023-01-15',
    lastLogin: '2025-09-05T14:30:00Z'
  }
];

export const mockFarms: Farm[] = [
  {
    id: 'farm001',
    name: 'Green Valley Dairy Farm',
    location: {
      address: 'Pune, Maharashtra, India',
      coordinates: { lat: 18.5204, lng: 73.8567 }
    },
    type: 'Dairy',
    size: '150 acres',
    established: '2015',
    license: 'MH-DAI-2023-001',
    owner: 'user001',
    animals: {
      cattle: 245,
      goats: 89,
      sheep: 0,
      poultry: 53
    },
    totalAnimals: 387,
    complianceScore: 97,
    lastInspection: '2025-08-15',
    certifications: ['Organic', 'FSSAI'],
    contact: {
      phone: '+91 9876543210',
      email: 'contact@greenvalley.com'
    },
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=200'
  },
  {
    id: 'farm002',
    name: 'Sunrise Goat Ranch',
    location: {
      address: 'Nashik, Maharashtra, India',
      coordinates: { lat: 19.9975, lng: 73.7898 }
    },
    type: 'Goat Farm',
    size: '75 acres',
    established: '2018',
    license: 'MH-GOT-2023-002',
    owner: 'user001',
    animals: {
      cattle: 0,
      goats: 156,
      sheep: 0,
      poultry: 0
    },
    totalAnimals: 156,
    complianceScore: 94,
    lastInspection: '2025-07-20',
    certifications: ['FSSAI'],
    contact: {
      phone: '+91 9876543211',
      email: 'contact@sunrisegoat.com'
    }
  }
];

export const mockAnimals: Animal[] = [
  {
    id: 'COW001',
    farmId: 'farm001',
    name: 'Ganga',
    type: 'Cattle',
    breed: 'Holstein Friesian',
    age: '3 years 2 months',
    weight: 450,
    gender: 'Female',
    birthDate: '2022-05-15',
    qrCode: 'QR-COW001-2024',
    rfidTag: 'RFID-COW001',
    status: 'Active',
    healthStatus: 'Healthy',
    lastTreatment: '2024-08-15',
    complianceStatus: 'Safe',
    milkProduction: {
      daily: 25,
      monthly: 750,
      lactationCycle: 2
    },
    vaccinations: [
      {
        vaccine: 'FMD',
        date: '2025-03-15',
        nextDue: '2025-09-15'
      }
    ],
    treatments: ['TRT001']
  },
  {
    id: 'GOT025',
    farmId: 'farm001',
    name: 'Rama',
    type: 'Goat',
    breed: 'Boer',
    age: '2 years 1 month',
    weight: 65,
    gender: 'Male',
    birthDate: '2023-08-10',
    qrCode: 'QR-GOT025-2024',
    rfidTag: 'RFID-GOT025',
    status: 'Active',
    healthStatus: 'Under Treatment',
    lastTreatment: '2024-09-03',
    complianceStatus: 'Withdrawal',
    withdrawalDate: '2024-09-10',
    vaccinations: [
      {
        vaccine: 'PPR',
        date: '2025-01-20',
        nextDue: '2025-07-20'
      }
    ],
    treatments: ['TRT002']
  }
];

export const mockTreatments: Treatment[] = [
  {
    id: 'TRT001',
    animalId: 'COW001',
    farmId: 'farm001',
    date: '2024-08-15T09:30:00Z',
    drugName: 'Amoxicillin',
    drugId: 'DRUG001',
    dosage: '15mg/kg',
    route: 'Intramuscular',
    duration: '5 days',
    frequency: 'Once daily',
    reason: 'Mastitis',
    symptoms: ['Swelling', 'Heat', 'Pain in udder'],
    veterinarian: {
      id: 'vet001',
      name: 'Dr. Anil Verma',
      license: 'VET-MH-2020-156'
    },
    withdrawalPeriod: 7,
    safeDate: '2024-08-22T09:30:00Z',
    complianceStatus: 'Completed',
    cost: 350,
    notes: 'Monitor for improvement daily',
    followUpDate: '2024-08-18',
    images: [],
    approved: true,
    blockchainHash: 'abc123def456...'
  },
  {
    id: 'TRT002',
    animalId: 'GOT025',
    farmId: 'farm001',
    date: '2024-09-03T10:15:00Z',
    drugName: 'Oxytetracycline',
    drugId: 'DRUG002',
    dosage: '20mg/kg',
    route: 'Intramuscular',
    duration: '7 days',
    frequency: 'Once daily',
    reason: 'Respiratory Infection',
    symptoms: ['Coughing', 'Nasal discharge', 'Fever'],
    veterinarian: {
      id: 'vet001',
      name: 'Dr. Anil Verma',
      license: 'VET-MH-2020-156'
    },
    withdrawalPeriod: 10,
    safeDate: '2024-09-13T10:15:00Z',
    complianceStatus: 'Ongoing',
    cost: 280,
    notes: 'Continue until symptoms subside',
    followUpDate: '2024-09-06',
    images: [],
    approved: true
  }
];

export const mockDrugs: Drug[] = [
  {
    id: 'DRUG001',
    name: 'Amoxicillin',
    genericName: 'Amoxicillin Trihydrate',
    category: 'Beta-lactam Antibiotic',
    manufacturer: 'VetPharma India Ltd',
    batchNumber: 'AMX2024001',
    expiryDate: '2026-12-31',
    mrlLimit: 0.05,
    unit: 'mg/kg',
    withdrawalPeriods: {
      cattle: { milk: 7, meat: 14 },
      goats: { milk: 5, meat: 10 },
      poultry: { eggs: 3, meat: 7 }
    },
    dosageRange: {
      cattle: { min: 10, max: 20, unit: 'mg/kg' },
      goats: { min: 10, max: 15, unit: 'mg/kg' },
      poultry: { min: 20, max: 30, unit: 'mg/kg' }
    },
    sideEffects: ['Allergic reactions', 'GI disturbances'],
    contraindications: ['Penicillin allergy'],
    storage: 'Store below 25°C, protect from light',
    price: 45.50,
    prescriptionRequired: true
  },
  {
    id: 'DRUG002',
    name: 'Oxytetracycline',
    genericName: 'Oxytetracycline HCl',
    category: 'Tetracycline Antibiotic',
    manufacturer: 'AnimalHealth Corp',
    batchNumber: 'OXY2024001',
    expiryDate: '2026-06-30',
    mrlLimit: 0.1,
    unit: 'mg/kg',
    withdrawalPeriods: {
      cattle: { milk: 10, meat: 21 },
      goats: { milk: 8, meat: 18 },
      poultry: { eggs: 5, meat: 14 }
    },
    dosageRange: {
      cattle: { min: 15, max: 25, unit: 'mg/kg' },
      goats: { min: 15, max: 20, unit: 'mg/kg' },
      poultry: { min: 25, max: 35, unit: 'mg/kg' }
    },
    sideEffects: ['Tooth discoloration', 'GI upset'],
    contraindications: ['Pregnancy', 'Young animals'],
    storage: 'Store below 30°C, protect from moisture',
    price: 38.75,
    prescriptionRequired: true
  }
];

// Analytics and KPI Data
export const mockAnalytics = {
  kpis: {
    totalAnimals: 387,
    activeAlerts: 5,
    complianceRate: 97.8,
    pendingWithdrawals: 8,
    monthlyTreatments: 23,
    costSavings: 45230,
    riskScore: 15,
    efficiency: 94.2
  },
  amuTrends: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    data: [145, 132, 156, 143, 167, 156]
  },
  drugCategories: {
    labels: ['Antibiotics', 'Vaccines', 'Vitamins', 'Anti-parasitic'],
    data: [45, 25, 20, 10]
  },
  complianceScores: {
    labels: ['Farm 1', 'Farm 2', 'Farm 3', 'Farm 4', 'Farm 5'],
    data: [97, 94, 98, 92, 96]
  },
  treatmentHistory: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    treatments: [23, 19, 31, 25, 28, 23],
    vaccinations: [45, 52, 48, 61, 55, 67]
  }
};

export const mockAlerts = [
  {
    id: 'alert001',
    type: 'withdrawal',
    severity: 'high',
    animal: 'GOT025',
    message: 'Withdrawal period ends in 2 days',
    date: '2024-09-05'
  },
  {
    id: 'alert002',
    type: 'compliance',
    severity: 'medium',
    farm: 'farm001',
    message: 'Monthly compliance report due',
    date: '2024-09-04'
  },
  {
    id: 'alert003',
    type: 'health',
    severity: 'low',
    animal: 'COW001',
    message: 'Vaccination due next week',
    date: '2024-09-03'
  }
];
