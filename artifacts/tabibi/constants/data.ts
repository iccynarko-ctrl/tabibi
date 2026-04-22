export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  distance: number;
  phone: string;
  address: string;
  city: string;
  wilaya: string;
  lat: number;
  lng: number;
  imageUrl?: string;
  workingHours: WorkingHours[];
  experience: number;
  price: number;
  available: boolean;
  sector: "public" | "private";
}

export interface WorkingHours {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  type: "hospital" | "clinic" | "pharmacy";
  rating: number;
  distance: number;
  phone: string;
  address: string;
  city: string;
  wilaya: string;
  lat: number;
  lng: number;
  emergency: boolean;
  specialties: string[];
}

export interface Lab {
  id: string;
  name: string;
  category: LabCategory;
  rating: number;
  distance: number;
  phone: string;
  address: string;
  city: string;
  wilaya: string;
  lat: number;
  lng: number;
  services: string[];
  openingTime: string;
  closingTime: string;
}

export type LabCategory =
  | "biochemistry"
  | "hematology"
  | "immunology"
  | "microbiology"
  | "molecular"
  | "radiology";

export interface Specialty {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  color: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "cancelled";
  notes?: string;
}

export const SPECIALTIES: Specialty[] = [
  { id: "general", name: "General", nameAr: "طب عام", icon: "user-md", color: "#0891b2" },
  { id: "cardiology", name: "Cardiology", nameAr: "أمراض القلب", icon: "heartbeat", color: "#ef4444" },
  { id: "neurology", name: "Neurology", nameAr: "الأعصاب", icon: "brain", color: "#8b5cf6" },
  { id: "pediatrics", name: "Pediatrics", nameAr: "الأطفال", icon: "child", color: "#f59e0b" },
  { id: "dermatology", name: "Dermatology", nameAr: "الجلدية", icon: "spa", color: "#ec4899" },
  { id: "gynecology", name: "Gynecology", nameAr: "النساء والتوليد", icon: "female", color: "#db2777" },
  { id: "surgery", name: "Surgery", nameAr: "جراحة عامة", icon: "cut", color: "#64748b" },
  { id: "ophthalmology", name: "Ophthalmology", nameAr: "طب العيون", icon: "eye", color: "#0284c7" },
  { id: "orthopedics", name: "Orthopedics", nameAr: "العظام", icon: "bone", color: "#78716c" },
  { id: "psychiatry", name: "Psychiatry", nameAr: "الطب النفسي", icon: "brain", color: "#a855f7" },
  { id: "urology", name: "Urology", nameAr: "المسالك البولية", icon: "tint", color: "#3b82f6" },
  { id: "pulmonology", name: "Pulmonology", nameAr: "أمراض الرئة", icon: "lungs", color: "#06b6d4" },
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Ahmed Benali",
    specialty: "Cardiology",
    rating: 4.8,
    reviewCount: 124,
    distance: 0.8,
    phone: "+213 555 123 456",
    address: "12 Rue Didouche Mourad",
    city: "Alger Centre",
    wilaya: "Alger",
    lat: 36.7372,
    lng: 3.0867,
    experience: 15,
    price: 2000,
    available: true,
    sector: "private",
    workingHours: [
      { day: "Lundi", open: "08:00", close: "17:00", closed: false },
      { day: "Mardi", open: "08:00", close: "17:00", closed: false },
      { day: "Mercredi", open: "08:00", close: "13:00", closed: false },
      { day: "Jeudi", open: "08:00", close: "17:00", closed: false },
      { day: "Vendredi", open: "08:00", close: "12:00", closed: false },
      { day: "Samedi", open: "09:00", close: "13:00", closed: false },
      { day: "Dimanche", open: "", close: "", closed: true },
    ],
  },
  {
    id: "d2",
    name: "Dr. Fatima Khelil",
    specialty: "Pediatrics",
    rating: 4.9,
    reviewCount: 89,
    distance: 1.2,
    phone: "+213 555 234 567",
    address: "5 Boulevard Khemisti",
    city: "Bab El Oued",
    wilaya: "Alger",
    lat: 36.7484,
    lng: 3.0574,
    experience: 10,
    price: 1500,
    available: true,
    sector: "private",
    workingHours: [
      { day: "Lundi", open: "09:00", close: "18:00", closed: false },
      { day: "Mardi", open: "09:00", close: "18:00", closed: false },
      { day: "Mercredi", open: "09:00", close: "18:00", closed: false },
      { day: "Jeudi", open: "09:00", close: "18:00", closed: false },
      { day: "Vendredi", open: "09:00", close: "13:00", closed: false },
      { day: "Samedi", open: "09:00", close: "14:00", closed: false },
      { day: "Dimanche", open: "", close: "", closed: true },
    ],
  },
  {
    id: "d3",
    name: "Dr. Karim Meziane",
    specialty: "General",
    rating: 4.5,
    reviewCount: 203,
    distance: 0.5,
    phone: "+213 555 345 678",
    address: "78 Rue Larbi Ben M'hidi",
    city: "Hussein Dey",
    wilaya: "Alger",
    lat: 36.7210,
    lng: 3.1050,
    experience: 8,
    price: 1000,
    available: false,
    sector: "public",
    workingHours: [
      { day: "Lundi", open: "08:00", close: "12:00", closed: false },
      { day: "Mardi", open: "08:00", close: "12:00", closed: false },
      { day: "Mercredi", open: "08:00", close: "12:00", closed: false },
      { day: "Jeudi", open: "08:00", close: "12:00", closed: false },
      { day: "Vendredi", open: "08:00", close: "10:00", closed: false },
      { day: "Samedi", open: "", close: "", closed: true },
      { day: "Dimanche", open: "", close: "", closed: true },
    ],
  },
  {
    id: "d4",
    name: "Dr. Sara Boumediène",
    specialty: "Dermatology",
    rating: 4.7,
    reviewCount: 67,
    distance: 2.1,
    phone: "+213 555 456 789",
    address: "23 Avenue de l'ALN",
    city: "El Harrach",
    wilaya: "Alger",
    lat: 36.7033,
    lng: 3.1301,
    experience: 12,
    price: 1800,
    available: true,
    sector: "private",
    workingHours: [
      { day: "Lundi", open: "10:00", close: "19:00", closed: false },
      { day: "Mardi", open: "10:00", close: "19:00", closed: false },
      { day: "Mercredi", open: "", close: "", closed: true },
      { day: "Jeudi", open: "10:00", close: "19:00", closed: false },
      { day: "Vendredi", open: "10:00", close: "19:00", closed: false },
      { day: "Samedi", open: "10:00", close: "15:00", closed: false },
      { day: "Dimanche", open: "", close: "", closed: true },
    ],
  },
  {
    id: "d5",
    name: "Dr. Omar Taleb",
    specialty: "Neurology",
    rating: 4.6,
    reviewCount: 45,
    distance: 3.5,
    phone: "+213 555 567 890",
    address: "10 Rue Abane Ramdane",
    city: "Kouba",
    wilaya: "Alger",
    lat: 36.7180,
    lng: 3.0730,
    experience: 20,
    price: 2500,
    available: true,
    sector: "private",
    workingHours: [
      { day: "Lundi", open: "09:00", close: "17:00", closed: false },
      { day: "Mardi", open: "09:00", close: "17:00", closed: false },
      { day: "Mercredi", open: "09:00", close: "17:00", closed: false },
      { day: "Jeudi", open: "09:00", close: "17:00", closed: false },
      { day: "Vendredi", open: "09:00", close: "12:00", closed: false },
      { day: "Samedi", open: "", close: "", closed: true },
      { day: "Dimanche", open: "", close: "", closed: true },
    ],
  },
];

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "h1",
    name: "CHU Mustapha Pacha",
    type: "hospital",
    rating: 4.2,
    distance: 1.5,
    phone: "+213 21 23 56 00",
    address: "Place du 1er Mai",
    city: "Sidi M'hamed",
    wilaya: "Alger",
    lat: 36.7397,
    lng: 3.0636,
    emergency: true,
    specialties: ["Urgences", "Chirurgie", "Cardiologie", "Neurologie"],
  },
  {
    id: "h2",
    name: "Clinique El Azhar",
    type: "clinic",
    rating: 4.5,
    distance: 0.9,
    phone: "+213 21 67 89 12",
    address: "Rue des Frères Aissou",
    city: "Ben Aknoun",
    wilaya: "Alger",
    lat: 36.7668,
    lng: 3.0185,
    emergency: false,
    specialties: ["Chirurgie", "Maternité", "Pédiatrie"],
  },
  {
    id: "h3",
    name: "Hôpital Nefissa Hamoud",
    type: "hospital",
    rating: 4.0,
    distance: 2.8,
    phone: "+213 21 50 11 22",
    address: "Rue Hassiba Ben Bouali",
    city: "Alger Centre",
    wilaya: "Alger",
    lat: 36.7289,
    lng: 3.0876,
    emergency: true,
    specialties: ["Maternité", "Pédiatrie", "Gynécologie"],
  },
];

export const MOCK_LABS: Lab[] = [
  {
    id: "l1",
    name: "Labo Pasteur",
    category: "biochemistry",
    rating: 4.7,
    distance: 0.6,
    phone: "+213 21 45 67 89",
    address: "8 Rue Pasteur",
    city: "Alger Centre",
    wilaya: "Alger",
    lat: 36.7365,
    lng: 3.0863,
    services: ["NFS", "Glycémie", "Cholestérol", "Urée", "Créatinine"],
    openingTime: "07:00",
    closingTime: "18:00",
  },
  {
    id: "l2",
    name: "Centre d'Imagerie Médicale",
    category: "radiology",
    rating: 4.8,
    distance: 1.8,
    phone: "+213 21 56 78 90",
    address: "45 Avenue Souidani Boudjemaa",
    city: "El Biar",
    wilaya: "Alger",
    lat: 36.7640,
    lng: 3.0342,
    services: ["IRM", "Scanner", "Radiographie", "Échographie", "Mammographie"],
    openingTime: "08:00",
    closingTime: "20:00",
  },
  {
    id: "l3",
    name: "BioAnalyse Lab",
    category: "hematology",
    rating: 4.6,
    distance: 1.1,
    phone: "+213 21 34 56 78",
    address: "12 Cité des Orangers",
    city: "Bouzaréah",
    wilaya: "Alger",
    lat: 36.7800,
    lng: 3.0100,
    services: ["Hémogramme", "Groupe Sanguin", "TP", "TCK", "Fer Sérique"],
    openingTime: "07:30",
    closingTime: "17:30",
  },
  {
    id: "l4",
    name: "GenLab Algérie",
    category: "molecular",
    rating: 4.9,
    distance: 4.2,
    phone: "+213 21 78 90 12",
    address: "Pôle Scientifique de Sidi Abdallah",
    city: "Rahmania",
    wilaya: "Alger",
    lat: 36.7100,
    lng: 2.9300,
    services: ["PCR COVID", "Tests Génétiques", "Biologie Moléculaire", "Diagnostics Infectieux"],
    openingTime: "08:00",
    closingTime: "17:00",
  },
];

export const TIME_SLOTS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00",
];

export const LAB_CATEGORIES: { id: LabCategory; name: string; nameAr: string; icon: string; color: string }[] = [
  { id: "biochemistry", name: "Biochimie", nameAr: "كيمياء حيوية", icon: "flask", color: "#0891b2" },
  { id: "hematology", name: "Hématologie", nameAr: "علم الدم", icon: "tint", color: "#ef4444" },
  { id: "immunology", name: "Immunologie", nameAr: "المناعة", icon: "shield-alt", color: "#8b5cf6" },
  { id: "microbiology", name: "Microbiologie", nameAr: "الأحياء الدقيقة", icon: "microscope", color: "#10b981" },
  { id: "molecular", name: "Biologie Moléculaire", nameAr: "التشخيص الجزيئي", icon: "dna", color: "#f59e0b" },
  { id: "radiology", name: "Imagerie Médicale", nameAr: "الأجهزة الطبية", icon: "x-ray", color: "#64748b" },
];
