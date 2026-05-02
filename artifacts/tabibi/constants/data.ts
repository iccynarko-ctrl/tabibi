export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyId: string;
  rating: number;
  reviewCount: number;
  distance: number;
  phone: string;
  address: string;
  city: string;
  wilaya: string;
  wilayaCode: number;
  lat: number;
  lng: number;
  experience: number;
  price: number;
  available: boolean;
  sector: "public" | "private";
  workingHours: WorkingHours[];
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
  wilayaCode: number;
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
  wilayaCode: number;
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

export interface Wilaya {
  code: number;
  name: string;
  nameAr: string;
  capital: string;
  lat: number;
  lng: number;
}

export const WILAYAS: Wilaya[] = [
  { code: 1, name: "Adrar", nameAr: "أدرار", capital: "Adrar", lat: 27.874, lng: -0.294 },
  { code: 2, name: "Chlef", nameAr: "الشلف", capital: "Chlef", lat: 36.165, lng: 1.330 },
  { code: 3, name: "Laghouat", nameAr: "الأغواط", capital: "Laghouat", lat: 33.800, lng: 2.864 },
  { code: 4, name: "Oum El Bouaghi", nameAr: "أم البواقي", capital: "Oum El Bouaghi", lat: 35.870, lng: 7.108 },
  { code: 5, name: "Batna", nameAr: "باتنة", capital: "Batna", lat: 35.556, lng: 6.174 },
  { code: 6, name: "Béjaïa", nameAr: "بجاية", capital: "Béjaïa", lat: 36.750, lng: 5.064 },
  { code: 7, name: "Biskra", nameAr: "بسكرة", capital: "Biskra", lat: 34.850, lng: 5.728 },
  { code: 8, name: "Béchar", nameAr: "بشار", capital: "Béchar", lat: 31.617, lng: -2.217 },
  { code: 9, name: "Blida", nameAr: "البليدة", capital: "Blida", lat: 36.470, lng: 2.828 },
  { code: 10, name: "Bouira", nameAr: "البويرة", capital: "Bouira", lat: 36.374, lng: 3.901 },
  { code: 11, name: "Tamanrasset", nameAr: "تمنراست", capital: "Tamanrasset", lat: 22.785, lng: 5.523 },
  { code: 12, name: "Tébessa", nameAr: "تبسة", capital: "Tébessa", lat: 35.404, lng: 8.120 },
  { code: 13, name: "Tlemcen", nameAr: "تلمسان", capital: "Tlemcen", lat: 34.879, lng: -1.315 },
  { code: 14, name: "Tiaret", nameAr: "تيارت", capital: "Tiaret", lat: 35.371, lng: 1.322 },
  { code: 15, name: "Tizi Ouzou", nameAr: "تيزي وزو", capital: "Tizi Ouzou", lat: 36.717, lng: 4.046 },
  { code: 16, name: "Alger", nameAr: "الجزائر", capital: "Alger", lat: 36.737, lng: 3.086 },
  { code: 17, name: "Djelfa", nameAr: "الجلفة", capital: "Djelfa", lat: 34.674, lng: 3.263 },
  { code: 18, name: "Jijel", nameAr: "جيجل", capital: "Jijel", lat: 36.820, lng: 5.766 },
  { code: 19, name: "Sétif", nameAr: "سطيف", capital: "Sétif", lat: 36.190, lng: 5.409 },
  { code: 20, name: "Saïda", nameAr: "سعيدة", capital: "Saïda", lat: 34.830, lng: 0.151 },
  { code: 21, name: "Skikda", nameAr: "سكيكدة", capital: "Skikda", lat: 36.876, lng: 6.906 },
  { code: 22, name: "Sidi Bel Abbès", nameAr: "سيدي بلعباس", capital: "Sidi Bel Abbès", lat: 35.190, lng: -0.630 },
  { code: 23, name: "Annaba", nameAr: "عنابة", capital: "Annaba", lat: 36.900, lng: 7.767 },
  { code: 24, name: "Guelma", nameAr: "قالمة", capital: "Guelma", lat: 36.462, lng: 7.430 },
  { code: 25, name: "Constantine", nameAr: "قسنطينة", capital: "Constantine", lat: 36.365, lng: 6.614 },
  { code: 26, name: "Médéa", nameAr: "المدية", capital: "Médéa", lat: 36.264, lng: 2.750 },
  { code: 27, name: "Mostaganem", nameAr: "مستغانم", capital: "Mostaganem", lat: 35.932, lng: 0.089 },
  { code: 28, name: "M'Sila", nameAr: "المسيلة", capital: "M'Sila", lat: 35.706, lng: 4.544 },
  { code: 29, name: "Mascara", nameAr: "معسكر", capital: "Mascara", lat: 35.396, lng: 0.140 },
  { code: 30, name: "Ouargla", nameAr: "ورقلة", capital: "Ouargla", lat: 31.950, lng: 5.324 },
  { code: 31, name: "Oran", nameAr: "وهران", capital: "Oran", lat: 35.696, lng: -0.634 },
  { code: 32, name: "El Bayadh", nameAr: "البيض", capital: "El Bayadh", lat: 33.683, lng: 1.018 },
  { code: 33, name: "Illizi", nameAr: "إليزي", capital: "Illizi", lat: 26.507, lng: 8.483 },
  { code: 34, name: "Bordj Bou Arréridj", nameAr: "برج بوعريريج", capital: "Bordj Bou Arréridj", lat: 36.072, lng: 4.762 },
  { code: 35, name: "Boumerdès", nameAr: "بومرداس", capital: "Boumerdès", lat: 36.769, lng: 3.478 },
  { code: 36, name: "El Tarf", nameAr: "الطارف", capital: "El Tarf", lat: 36.768, lng: 8.315 },
  { code: 37, name: "Tindouf", nameAr: "تندوف", capital: "Tindouf", lat: 27.673, lng: -8.138 },
  { code: 38, name: "Tissemsilt", nameAr: "تيسمسيلت", capital: "Tissemsilt", lat: 35.607, lng: 1.812 },
  { code: 39, name: "El Oued", nameAr: "الوادي", capital: "El Oued", lat: 33.358, lng: 6.863 },
  { code: 40, name: "Khenchela", nameAr: "خنشلة", capital: "Khenchela", lat: 35.435, lng: 7.143 },
  { code: 41, name: "Souk Ahras", nameAr: "سوق أهراس", capital: "Souk Ahras", lat: 36.287, lng: 7.950 },
  { code: 42, name: "Tipaza", nameAr: "تيبازة", capital: "Tipaza", lat: 36.589, lng: 2.447 },
  { code: 43, name: "Mila", nameAr: "ميلة", capital: "Mila", lat: 36.450, lng: 6.265 },
  { code: 44, name: "Aïn Defla", nameAr: "عين الدفلى", capital: "Aïn Defla", lat: 36.264, lng: 1.967 },
  { code: 45, name: "Naâma", nameAr: "النعامة", capital: "Naâma", lat: 33.267, lng: -0.317 },
  { code: 46, name: "Aïn Témouchent", nameAr: "عين تموشنت", capital: "Aïn Témouchent", lat: 35.298, lng: -1.139 },
  { code: 47, name: "Ghardaïa", nameAr: "غرداية", capital: "Ghardaïa", lat: 32.491, lng: 3.673 },
  { code: 48, name: "Relizane", nameAr: "غليزان", capital: "Relizane", lat: 35.737, lng: 0.556 },
  { code: 49, name: "Timimoun", nameAr: "تيميمون", capital: "Timimoun", lat: 29.263, lng: 0.241 },
  { code: 50, name: "Bordj Badji Mokhtar", nameAr: "برج باجي مختار", capital: "Bordj Badji Mokhtar", lat: 21.329, lng: 0.949 },
  { code: 51, name: "Ouled Djellal", nameAr: "أولاد جلال", capital: "Ouled Djellal", lat: 34.417, lng: 5.073 },
  { code: 52, name: "Béni Abbès", nameAr: "بني عباس", capital: "Béni Abbès", lat: 30.129, lng: -2.168 },
  { code: 53, name: "In Salah", nameAr: "عين صالح", capital: "In Salah", lat: 27.197, lng: 2.462 },
  { code: 54, name: "In Guezzam", nameAr: "عين قزام", capital: "In Guezzam", lat: 19.563, lng: 5.769 },
  { code: 55, name: "Touggourt", nameAr: "تقرت", capital: "Touggourt", lat: 33.100, lng: 6.067 },
  { code: 56, name: "Djanet", nameAr: "جانت", capital: "Djanet", lat: 24.555, lng: 9.484 },
  { code: 57, name: "El M'Ghair", nameAr: "المغير", capital: "El M'Ghair", lat: 33.952, lng: 5.923 },
  { code: 58, name: "El Meniaa", nameAr: "المنيعة", capital: "El Meniaa", lat: 30.593, lng: 2.880 },
];

export const SPECIALTIES: Specialty[] = [
  { id: "general", name: "Médecine Générale", nameAr: "طب عام", icon: "user", color: "#0891b2" },
  { id: "cardiology", name: "Cardiologie", nameAr: "أمراض القلب", icon: "heartbeat", color: "#ef4444" },
  { id: "neurology", name: "Neurologie", nameAr: "الأعصاب", icon: "brain", color: "#8b5cf6" },
  { id: "pediatrics", name: "Pédiatrie", nameAr: "طب الأطفال", icon: "child", color: "#f59e0b" },
  { id: "dermatology", name: "Dermatologie", nameAr: "الجلدية", icon: "spa", color: "#ec4899" },
  { id: "gynecology", name: "Gynécologie", nameAr: "النساء والتوليد", icon: "female", color: "#db2777" },
  { id: "surgery", name: "Chirurgie Générale", nameAr: "جراحة عامة", icon: "cut", color: "#64748b" },
  { id: "ophthalmology", name: "Ophtalmologie", nameAr: "طب العيون", icon: "eye", color: "#0284c7" },
  { id: "orthopedics", name: "Orthopédie", nameAr: "جراحة العظام", icon: "bone", color: "#78716c" },
  { id: "psychiatry", name: "Psychiatrie", nameAr: "الطب النفسي", icon: "brain", color: "#a855f7" },
  { id: "urology", name: "Urologie", nameAr: "المسالك البولية", icon: "tint", color: "#3b82f6" },
  { id: "pulmonology", name: "Pneumologie", nameAr: "أمراض الرئة", icon: "lungs", color: "#06b6d4" },
  { id: "gastroenterology", name: "Gastroentérologie", nameAr: "أمراض الجهاز الهضمي", icon: "stethoscope", color: "#84cc16" },
  { id: "endocrinology", name: "Endocrinologie", nameAr: "الغدد الصماء", icon: "flask", color: "#f97316" },
  { id: "nephrology", name: "Néphrologie", nameAr: "أمراض الكلى", icon: "tint", color: "#0ea5e9" },
  { id: "hematology", name: "Hématologie", nameAr: "أمراض الدم", icon: "tint", color: "#dc2626" },
  { id: "rheumatology", name: "Rhumatologie", nameAr: "أمراض الروماتيزم", icon: "bone", color: "#d97706" },
  { id: "ent", name: "ORL", nameAr: "أمراض الأنف والأذن والحنجرة", icon: "ear", color: "#7c3aed" },
  { id: "dentistry", name: "Chirurgie Dentaire", nameAr: "طب الأسنان", icon: "tooth", color: "#14b8a6" },
  { id: "radiology", name: "Radiologie", nameAr: "الأشعة والتصوير", icon: "x-ray", color: "#64748b" },
];

function makeHours(open: string, close: string, noFriSat = false): WorkingHours[] {
  return [
    { day: "Lundi", open, close, closed: false },
    { day: "Mardi", open, close, closed: false },
    { day: "Mercredi", open, close, closed: false },
    { day: "Jeudi", open, close, closed: false },
    { day: "Vendredi", open, close, closed: noFriSat },
    { day: "Samedi", open, close, closed: noFriSat },
    { day: "Dimanche", open: "", close: "", closed: true },
  ];
}

function makeHalfDay(): WorkingHours[] {
  return [
    { day: "Lundi", open: "08:00", close: "12:00", closed: false },
    { day: "Mardi", open: "08:00", close: "12:00", closed: false },
    { day: "Mercredi", open: "08:00", close: "12:00", closed: false },
    { day: "Jeudi", open: "08:00", close: "12:00", closed: false },
    { day: "Vendredi", open: "08:00", close: "11:00", closed: false },
    { day: "Samedi", open: "", close: "", closed: true },
    { day: "Dimanche", open: "", close: "", closed: true },
  ];
}

export const MOCK_DOCTORS: Doctor[] = [
  // ─── ALGER (W. 16) ───────────────────────────────────────────────
  {
    id: "d-alger-001", name: "Dr. Ahmed Benali", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.8, reviewCount: 214, distance: 0.8, phone: "+213 21 23 45 67",
    address: "12 Rue Didouche Mourad", city: "Alger Centre", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7372, lng: 3.0867, experience: 20, price: 3000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },
  {
    id: "d-alger-002", name: "Dr. Fatima Khelil", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.9, reviewCount: 189, distance: 1.2, phone: "+213 21 67 89 01",
    address: "5 Boulevard Khemisti", city: "Bab El Oued", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7484, lng: 3.0574, experience: 14, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-alger-003", name: "Dr. Karim Meziane", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 340, distance: 0.5, phone: "+213 21 34 56 78",
    address: "78 Rue Larbi Ben M'hidi", city: "Hussein Dey", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7210, lng: 3.1050, experience: 9, price: 1500, available: false, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-alger-004", name: "Dr. Sara Boumediène", specialty: "Dermatologie", specialtyId: "dermatology",
    rating: 4.7, reviewCount: 98, distance: 2.1, phone: "+213 21 45 67 89",
    address: "23 Avenue de l'ALN", city: "El Harrach", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7033, lng: 3.1301, experience: 12, price: 2500, available: true, sector: "private",
    workingHours: makeHours("10:00", "19:00"),
  },
  {
    id: "d-alger-005", name: "Dr. Omar Taleb", specialty: "Neurologie", specialtyId: "neurology",
    rating: 4.6, reviewCount: 67, distance: 3.5, phone: "+213 21 56 78 90",
    address: "10 Rue Abane Ramdane", city: "Kouba", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7180, lng: 3.0730, experience: 22, price: 3500, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },
  {
    id: "d-alger-006", name: "Dr. Nadia Boudiaf", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.9, reviewCount: 156, distance: 1.8, phone: "+213 21 78 90 12",
    address: "34 Rue des Frères Aissou", city: "Ben Aknoun", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7670, lng: 3.0200, experience: 16, price: 2500, available: true, sector: "private",
    workingHours: makeHours("10:00", "18:00"),
  },
  {
    id: "d-alger-007", name: "Dr. Rachid Hamidi", specialty: "Chirurgie Générale", specialtyId: "surgery",
    rating: 4.7, reviewCount: 82, distance: 2.5, phone: "+213 21 89 01 23",
    address: "CHU Mustapha Pacha, Place du 1er Mai", city: "Sidi M'hamed", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7397, lng: 3.0636, experience: 18, price: 5000, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-alger-008", name: "Dr. Leila Aïssaoui", specialty: "Ophtalmologie", specialtyId: "ophthalmology",
    rating: 4.6, reviewCount: 73, distance: 1.4, phone: "+213 21 90 12 34",
    address: "15 Rue Hassiba Ben Bouali", city: "Alger Centre", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7289, lng: 3.0876, experience: 11, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },
  {
    id: "d-alger-009", name: "Dr. Mohamed Bensalem", specialty: "Gastroentérologie", specialtyId: "gastroenterology",
    rating: 4.5, reviewCount: 55, distance: 4.0, phone: "+213 21 11 22 33",
    address: "7 Avenue Pasteur", city: "Bir Mourad Raïs", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7350, lng: 3.0650, experience: 13, price: 3000, available: false, sector: "private",
    workingHours: makeHours("10:00", "18:00"),
  },
  {
    id: "d-alger-010", name: "Dr. Amina Cheriet", specialty: "Chirurgie Dentaire", specialtyId: "dentistry",
    rating: 4.8, reviewCount: 201, distance: 0.9, phone: "+213 21 44 55 66",
    address: "8 Rue Ali Boumendjel", city: "Alger Centre", wilaya: "Alger", wilayaCode: 16,
    lat: 36.7400, lng: 3.0800, experience: 8, price: 1500, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },

  // ─── ORAN (W. 31) ─────────────────────────────────────────────────
  {
    id: "d-oran-001", name: "Dr. Khalid Benzerrouk", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.8, reviewCount: 167, distance: 1.0, phone: "+213 41 33 44 55",
    address: "12 Rue Commandant Ferradj", city: "Oran", wilaya: "Oran", wilayaCode: 31,
    lat: 35.6969, lng: -0.6331, experience: 18, price: 3000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },
  {
    id: "d-oran-002", name: "Dr. Yasmine Bensaïd", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.7, reviewCount: 134, distance: 1.5, phone: "+213 41 55 66 77",
    address: "45 Boulevard Soummam", city: "Oran", wilaya: "Oran", wilayaCode: 31,
    lat: 35.7050, lng: -0.6250, experience: 12, price: 2500, available: true, sector: "private",
    workingHours: makeHours("10:00", "18:00"),
  },
  {
    id: "d-oran-003", name: "Dr. Abdelhak Boutaleb", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 289, distance: 0.7, phone: "+213 41 22 33 44",
    address: "18 Rue Khemisti", city: "Es Sénia", wilaya: "Oran", wilayaCode: 31,
    lat: 35.6720, lng: -0.6080, experience: 15, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-oran-004", name: "Dr. Souad Bekkouche", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.9, reviewCount: 203, distance: 2.2, phone: "+213 41 66 77 88",
    address: "30 Avenue de l'Armée de Libération", city: "Bir El Djir", wilaya: "Oran", wilayaCode: 31,
    lat: 35.7300, lng: -0.5900, experience: 10, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-oran-005", name: "Dr. Mustapha Kaced", specialty: "Orthopédie", specialtyId: "orthopedics",
    rating: 4.6, reviewCount: 78, distance: 3.1, phone: "+213 41 77 88 99",
    address: "CHU d'Oran, Rue Larbi Tebessi", city: "Oran", wilaya: "Oran", wilayaCode: 31,
    lat: 35.7002, lng: -0.6450, experience: 20, price: 4000, available: false, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-oran-006", name: "Dr. Hana Meghnem", specialty: "Dermatologie", specialtyId: "dermatology",
    rating: 4.5, reviewCount: 91, distance: 1.8, phone: "+213 41 99 00 11",
    address: "77 Rue des Orangers", city: "Oran", wilaya: "Oran", wilayaCode: 31,
    lat: 35.6950, lng: -0.6400, experience: 8, price: 2000, available: true, sector: "private",
    workingHours: makeHours("10:00", "18:00"),
  },

  // ─── CONSTANTINE (W. 25) ─────────────────────────────────────────
  {
    id: "d-const-001", name: "Dr. Hocine Benmansour", specialty: "Neurologie", specialtyId: "neurology",
    rating: 4.9, reviewCount: 112, distance: 0.6, phone: "+213 31 92 11 22",
    address: "5 Rue Larbi Ben M'hidi", city: "Constantine", wilaya: "Constantine", wilayaCode: 25,
    lat: 36.3650, lng: 6.6142, experience: 25, price: 4000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },
  {
    id: "d-const-002", name: "Dr. Meriem Boudaoud", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.8, reviewCount: 178, distance: 1.1, phone: "+213 31 93 22 33",
    address: "12 Boulevard de l'Indépendance", city: "Constantine", wilaya: "Constantine", wilayaCode: 25,
    lat: 36.3700, lng: 6.6200, experience: 14, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-const-003", name: "Dr. Adel Kheffache", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.7, reviewCount: 95, distance: 2.4, phone: "+213 31 94 33 44",
    address: "CHU Ben Badis", city: "Constantine", wilaya: "Constantine", wilayaCode: 25,
    lat: 36.3600, lng: 6.5900, experience: 17, price: 3500, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-const-004", name: "Dr. Imane Laidoudi", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.6, reviewCount: 143, distance: 1.8, phone: "+213 31 95 44 55",
    address: "34 Rue Aouati Mustapha", city: "Constantine", wilaya: "Constantine", wilayaCode: 25,
    lat: 36.3750, lng: 6.6300, experience: 11, price: 2000, available: true, sector: "private",
    workingHours: makeHours("10:00", "18:00"),
  },

  // ─── ANNABA (W. 23) ─────────────────────────────────────────────
  {
    id: "d-annaba-001", name: "Dr. Tahar Boulekbache", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.7, reviewCount: 88, distance: 1.3, phone: "+213 38 86 11 22",
    address: "15 Rue Mohamed Khemisti", city: "Annaba", wilaya: "Annaba", wilayaCode: 23,
    lat: 36.8920, lng: 7.7680, experience: 16, price: 3000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },
  {
    id: "d-annaba-002", name: "Dr. Nour El Houda Messaoudi", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 220, distance: 0.9, phone: "+213 38 87 22 33",
    address: "8 Boulevard du 1er Novembre", city: "Annaba", wilaya: "Annaba", wilayaCode: 23,
    lat: 36.8990, lng: 7.7750, experience: 7, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-annaba-003", name: "Dr. Samir Mansouri", specialty: "Urologie", specialtyId: "urology",
    rating: 4.6, reviewCount: 61, distance: 2.7, phone: "+213 38 88 33 44",
    address: "CHU Ibn Sina", city: "Annaba", wilaya: "Annaba", wilayaCode: 23,
    lat: 36.9050, lng: 7.7600, experience: 14, price: 3500, available: false, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── SÉTIF (W. 19) ───────────────────────────────────────────────
  {
    id: "d-setif-001", name: "Dr. Fatiha Amrouche", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.8, reviewCount: 147, distance: 1.0, phone: "+213 36 90 11 22",
    address: "22 Rue Ahmed Houari", city: "Sétif", wilaya: "Sétif", wilayaCode: 19,
    lat: 36.1900, lng: 5.4090, experience: 13, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-setif-002", name: "Dr. Lamine Benaceur", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 312, distance: 0.4, phone: "+213 36 91 22 33",
    address: "5 Place de la République", city: "Sétif", wilaya: "Sétif", wilayaCode: 19,
    lat: 36.1860, lng: 5.4050, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-setif-003", name: "Dr. Wassila Gherbi", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.7, reviewCount: 79, distance: 2.3, phone: "+213 36 92 33 44",
    address: "CHU Saâdna Abdesslam", city: "Sétif", wilaya: "Sétif", wilayaCode: 19,
    lat: 36.1700, lng: 5.3900, experience: 19, price: 3000, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-setif-004", name: "Dr. Amar Benmessaoud", specialty: "Orthopédie", specialtyId: "orthopedics",
    rating: 4.5, reviewCount: 56, distance: 3.5, phone: "+213 36 93 44 55",
    address: "12 Rue de la Liberté", city: "Sétif", wilaya: "Sétif", wilayaCode: 19,
    lat: 36.1950, lng: 5.4200, experience: 15, price: 3500, available: true, sector: "private",
    workingHours: makeHours("10:00", "18:00"),
  },

  // ─── BATNA (W. 5) ────────────────────────────────────────────────
  {
    id: "d-batna-001", name: "Dr. Nawal Bensaâdia", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.6, reviewCount: 278, distance: 0.5, phone: "+213 33 86 11 22",
    address: "10 Avenue de la Révolution", city: "Batna", wilaya: "Batna", wilayaCode: 5,
    lat: 35.5558, lng: 6.1742, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-batna-002", name: "Dr. Sofiane Bouzid", specialty: "Chirurgie Générale", specialtyId: "surgery",
    rating: 4.8, reviewCount: 72, distance: 1.9, phone: "+213 33 87 22 33",
    address: "CHU de Batna, Rue Chahid Boukhlouf", city: "Batna", wilaya: "Batna", wilayaCode: 5,
    lat: 35.5600, lng: 6.1600, experience: 21, price: 5000, available: false, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-batna-003", name: "Dr. Louiza Oussalah", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.7, reviewCount: 123, distance: 1.2, phone: "+213 33 88 33 44",
    address: "28 Rue Mustapha Ben Boulaid", city: "Batna", wilaya: "Batna", wilayaCode: 5,
    lat: 35.5700, lng: 6.1800, experience: 9, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── BÉJAÏA (W. 6) ────────────────────────────────────────────────
  {
    id: "d-bejaia-001", name: "Dr. Lynda Mezouane", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.8, reviewCount: 132, distance: 1.0, phone: "+213 34 21 11 22",
    address: "5 Rue de la Liberté", city: "Béjaïa", wilaya: "Béjaïa", wilayaCode: 6,
    lat: 36.7500, lng: 5.0640, experience: 12, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-bejaia-002", name: "Dr. Idir Haddad", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.6, reviewCount: 68, distance: 2.4, phone: "+213 34 22 22 33",
    address: "CHU Khelil Amrane", city: "Béjaïa", wilaya: "Béjaïa", wilayaCode: 6,
    lat: 36.7400, lng: 5.0500, experience: 18, price: 3000, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-bejaia-003", name: "Dr. Samira Allam", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 198, distance: 0.7, phone: "+213 34 23 33 44",
    address: "18 Boulevard des Martyrs", city: "Béjaïa", wilaya: "Béjaïa", wilayaCode: 6,
    lat: 36.7600, lng: 5.0700, experience: 8, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TIZI OUZOU (W. 15) ──────────────────────────────────────────
  {
    id: "d-tizo-001", name: "Dr. Djamila Ferhat", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 267, distance: 0.6, phone: "+213 26 22 11 22",
    address: "7 Rue des Frères Belhadj", city: "Tizi Ouzou", wilaya: "Tizi Ouzou", wilayaCode: 15,
    lat: 36.7170, lng: 4.0460, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tizo-002", name: "Dr. Kamel Aït Ouyahia", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.7, reviewCount: 84, distance: 1.8, phone: "+213 26 23 22 33",
    address: "CHU Nedir Mohamed", city: "Tizi Ouzou", wilaya: "Tizi Ouzou", wilayaCode: 15,
    lat: 36.7100, lng: 4.0350, experience: 20, price: 3000, available: false, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tizo-003", name: "Dr. Kahina Belkacem", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.8, reviewCount: 119, distance: 1.3, phone: "+213 26 24 33 44",
    address: "22 Avenue Mouloud Mammeri", city: "Tizi Ouzou", wilaya: "Tizi Ouzou", wilayaCode: 15,
    lat: 36.7250, lng: 4.0550, experience: 10, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── BLIDA (W. 9) ────────────────────────────────────────────────
  {
    id: "d-blida-001", name: "Dr. Slimane Cherif", specialty: "Psychiatrie", specialtyId: "psychiatry",
    rating: 4.6, reviewCount: 54, distance: 1.5, phone: "+213 25 41 11 22",
    address: "EHS Frantz Fanon", city: "Blida", wilaya: "Blida", wilayaCode: 9,
    lat: 36.4700, lng: 2.8280, experience: 17, price: 3000, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-blida-002", name: "Dr. Hakima Bouazza", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.7, reviewCount: 141, distance: 0.8, phone: "+213 25 42 22 33",
    address: "14 Rue Ahmed Medeghri", city: "Blida", wilaya: "Blida", wilayaCode: 9,
    lat: 36.4750, lng: 2.8350, experience: 14, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-blida-003", name: "Dr. Azzedine Bouchaib", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 310, distance: 0.4, phone: "+213 25 43 33 44",
    address: "8 Boulevard de la Gare", city: "Blida", wilaya: "Blida", wilayaCode: 9,
    lat: 36.4680, lng: 2.8220, experience: 13, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TLEMCEN (W. 13) ─────────────────────────────────────────────
  {
    id: "d-tlemcen-001", name: "Dr. Abdelkader Benhamou", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 244, distance: 0.5, phone: "+213 43 26 11 22",
    address: "12 Rue Capitaine Allouche", city: "Tlemcen", wilaya: "Tlemcen", wilayaCode: 13,
    lat: 34.8790, lng: -1.3150, experience: 14, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tlemcen-002", name: "Dr. Soumia Bensaïd", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.7, reviewCount: 76, distance: 2.1, phone: "+213 43 27 22 33",
    address: "CHU de Tlemcen", city: "Tlemcen", wilaya: "Tlemcen", wilayaCode: 13,
    lat: 34.8750, lng: -1.3200, experience: 16, price: 3000, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tlemcen-003", name: "Dr. Farid Benmostefa", specialty: "Ophtalmologie", specialtyId: "ophthalmology",
    rating: 4.6, reviewCount: 88, distance: 1.3, phone: "+213 43 28 33 44",
    address: "25 Rue Moulay Ismail", city: "Tlemcen", wilaya: "Tlemcen", wilayaCode: 13,
    lat: 34.8820, lng: -1.3100, experience: 11, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },

  // ─── SIDI BEL ABBÈS (W. 22) ─────────────────────────────────────
  {
    id: "d-sba-001", name: "Dr. Mohamed Dib", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 267, distance: 0.6, phone: "+213 48 54 11 22",
    address: "5 Rue Colonel Lotfi", city: "Sidi Bel Abbès", wilaya: "Sidi Bel Abbès", wilayaCode: 22,
    lat: 35.1900, lng: -0.6300, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-sba-002", name: "Dr. Aicha Mebarki", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.6, reviewCount: 112, distance: 1.4, phone: "+213 48 55 22 33",
    address: "17 Boulevard de la Soummam", city: "Sidi Bel Abbès", wilaya: "Sidi Bel Abbès", wilayaCode: 22,
    lat: 35.1960, lng: -0.6380, experience: 9, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── MOSTAGANEM (W. 27) ──────────────────────────────────────────
  {
    id: "d-mosta-001", name: "Dr. Bachir Seghier", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 189, distance: 0.7, phone: "+213 45 21 11 22",
    address: "10 Rue des Frères Tigrine", city: "Mostaganem", wilaya: "Mostaganem", wilayaCode: 27,
    lat: 35.9320, lng: 0.0890, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-mosta-002", name: "Dr. Wafa Benali", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.7, reviewCount: 98, distance: 1.6, phone: "+213 45 22 22 33",
    address: "23 Avenue du 1er Novembre", city: "Mostaganem", wilaya: "Mostaganem", wilayaCode: 27,
    lat: 35.9380, lng: 0.0950, experience: 11, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── MASCARA (W. 29) ─────────────────────────────────────────────
  {
    id: "d-mascara-001", name: "Dr. Abdelkrim Ghezali", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 178, distance: 0.5, phone: "+213 45 80 11 22",
    address: "7 Rue Allal El Fassi", city: "Mascara", wilaya: "Mascara", wilayaCode: 29,
    lat: 35.3960, lng: 0.1400, experience: 13, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TIARET (W. 14) ──────────────────────────────────────────────
  {
    id: "d-tiaret-001", name: "Dr. Fateh Boulhadid", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 156, distance: 0.6, phone: "+213 46 42 11 22",
    address: "12 Rue Ibn Khaldoun", city: "Tiaret", wilaya: "Tiaret", wilayaCode: 14,
    lat: 35.3710, lng: 1.3220, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tiaret-002", name: "Dr. Naïma Boudinar", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.6, reviewCount: 87, distance: 1.7, phone: "+213 46 43 22 33",
    address: "5 Boulevard Houari Boumediène", city: "Tiaret", wilaya: "Tiaret", wilayaCode: 14,
    lat: 35.3780, lng: 1.3300, experience: 8, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── BOUIRA (W. 10) ───────────────────────────────────────────────
  {
    id: "d-bouira-001", name: "Dr. Rachida Fernaini", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 198, distance: 0.5, phone: "+213 26 94 11 22",
    address: "8 Rue Mohamed Boudiaf", city: "Bouira", wilaya: "Bouira", wilayaCode: 10,
    lat: 36.3740, lng: 3.9010, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── MÉDÉA (W. 26) ────────────────────────────────────────────────
  {
    id: "d-medea-001", name: "Dr. Youcef Benahmed", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 145, distance: 0.8, phone: "+213 25 58 11 22",
    address: "15 Rue Emir Abdelkader", city: "Médéa", wilaya: "Médéa", wilayaCode: 26,
    lat: 36.2640, lng: 2.7500, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TIPAZA (W. 42) ───────────────────────────────────────────────
  {
    id: "d-tipaza-001", name: "Dr. Amel Ferhat", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.5, reviewCount: 167, distance: 0.6, phone: "+213 24 47 11 22",
    address: "6 Rue Zighout Youcef", city: "Tipaza", wilaya: "Tipaza", wilayaCode: 42,
    lat: 36.5890, lng: 2.4470, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tipaza-002", name: "Dr. Mourad Labbaci", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.6, reviewCount: 59, distance: 2.1, phone: "+213 24 48 22 33",
    address: "12 Boulevard de la Mer", city: "Hadjout", wilaya: "Tipaza", wilayaCode: 42,
    lat: 36.5150, lng: 2.4100, experience: 14, price: 3000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },

  // ─── BOUMERDÈS (W. 35) ───────────────────────────────────────────
  {
    id: "d-boum-001", name: "Dr. Ouahiba Ziani", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.7, reviewCount: 114, distance: 0.9, phone: "+213 24 81 11 22",
    address: "7 Rue des Moudjahidine", city: "Boumerdès", wilaya: "Boumerdès", wilayaCode: 35,
    lat: 36.7690, lng: 3.4780, experience: 11, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-boum-002", name: "Dr. Mehdi Bessaïh", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 203, distance: 0.4, phone: "+213 24 82 22 33",
    address: "19 Cité des Rosiers", city: "Boumerdès", wilaya: "Boumerdès", wilayaCode: 35,
    lat: 36.7750, lng: 3.4820, experience: 8, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── AÏN DEFLA (W. 44) ───────────────────────────────────────────
  {
    id: "d-aindefla-001", name: "Dr. Hamid Meguellati", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 132, distance: 0.7, phone: "+213 27 61 11 22",
    address: "5 Rue Cheikh Bouamama", city: "Aïn Defla", wilaya: "Aïn Defla", wilayaCode: 44,
    lat: 36.2640, lng: 1.9670, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── JIJEL (W. 18) ────────────────────────────────────────────────
  {
    id: "d-jijel-001", name: "Dr. Sabrina Bensalah", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 148, distance: 0.6, phone: "+213 34 46 11 22",
    address: "10 Rue des Frères Abdelkader", city: "Jijel", wilaya: "Jijel", wilayaCode: 18,
    lat: 36.8200, lng: 5.7660, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-jijel-002", name: "Dr. Moussa Tahraoui", specialty: "Chirurgie Dentaire", specialtyId: "dentistry",
    rating: 4.5, reviewCount: 89, distance: 1.1, phone: "+213 34 47 22 33",
    address: "17 Boulevard Krim Belkacem", city: "Jijel", wilaya: "Jijel", wilayaCode: 18,
    lat: 36.8260, lng: 5.7720, experience: 7, price: 1500, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },

  // ─── SKIKDA (W. 21) ──────────────────────────────────────────────
  {
    id: "d-skikda-001", name: "Dr. Kheira Bouzidi", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.6, reviewCount: 101, distance: 1.0, phone: "+213 38 75 11 22",
    address: "8 Rue du 20 Août 1955", city: "Skikda", wilaya: "Skikda", wilayaCode: 21,
    lat: 36.8760, lng: 6.9060, experience: 13, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },
  {
    id: "d-skikda-002", name: "Dr. Hachemi Boukhors", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 189, distance: 0.5, phone: "+213 38 76 22 33",
    address: "22 Avenue Zighout Youcef", city: "Skikda", wilaya: "Skikda", wilayaCode: 21,
    lat: 36.8800, lng: 6.9100, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── GUELMA (W. 24) ──────────────────────────────────────────────
  {
    id: "d-guelma-001", name: "Dr. Farida Benabid", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 156, distance: 0.5, phone: "+213 37 20 11 22",
    address: "4 Rue Maâmar Benabdelmalek", city: "Guelma", wilaya: "Guelma", wilayaCode: 24,
    lat: 36.4620, lng: 7.4300, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── SOUK AHRAS (W. 41) ─────────────────────────────────────────
  {
    id: "d-soukahras-001", name: "Dr. Bilal Mansouri", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 134, distance: 0.6, phone: "+213 37 32 11 22",
    address: "6 Rue Emir Khaled", city: "Souk Ahras", wilaya: "Souk Ahras", wilayaCode: 41,
    lat: 36.2870, lng: 7.9500, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── EL TARF (W. 36) ─────────────────────────────────────────────
  {
    id: "d-eltarf-001", name: "Dr. Nabila Chaoui", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 119, distance: 0.7, phone: "+213 38 60 11 22",
    address: "5 Rue des Frères Mokhtar", city: "El Tarf", wilaya: "El Tarf", wilayaCode: 36,
    lat: 36.7680, lng: 8.3150, experience: 8, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── KHENCHELA (W. 40) ───────────────────────────────────────────
  {
    id: "d-khenchela-001", name: "Dr. Yassine Boulkroune", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 123, distance: 0.5, phone: "+213 32 32 11 22",
    address: "8 Rue Mohamed Boudiaf", city: "Khenchela", wilaya: "Khenchela", wilayaCode: 40,
    lat: 35.4350, lng: 7.1430, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── OUM EL BOUAGHI (W. 4) ──────────────────────────────────────
  {
    id: "d-oeb-001", name: "Dr. Samira Ferhat", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 145, distance: 0.6, phone: "+213 32 42 11 22",
    address: "11 Rue Salah Derradji", city: "Oum El Bouaghi", wilaya: "Oum El Bouaghi", wilayaCode: 4,
    lat: 35.8700, lng: 7.1080, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TÉBESSA (W. 12) ─────────────────────────────────────────────
  {
    id: "d-tebessa-001", name: "Dr. Hamza Bouaziz", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 167, distance: 0.5, phone: "+213 37 49 11 22",
    address: "14 Rue Hadj Lakhdar", city: "Tébessa", wilaya: "Tébessa", wilayaCode: 12,
    lat: 35.4040, lng: 8.1200, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-tebessa-002", name: "Dr. Hayet Chaouche", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.6, reviewCount: 78, distance: 1.4, phone: "+213 37 50 22 33",
    address: "25 Avenue Colonel Chawki", city: "Tébessa", wilaya: "Tébessa", wilayaCode: 12,
    lat: 35.4100, lng: 8.1280, experience: 12, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── MILA (W. 43) ─────────────────────────────────────────────────
  {
    id: "d-mila-001", name: "Dr. Abdelhamid Laouedj", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 112, distance: 0.7, phone: "+213 31 56 11 22",
    address: "9 Rue Seddik Benyahia", city: "Mila", wilaya: "Mila", wilayaCode: 43,
    lat: 36.4500, lng: 6.2650, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── BORDJ BOU ARRÉRIDJ (W. 34) ────────────────────────────────
  {
    id: "d-bba-001", name: "Dr. Chafia Belhamiti", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 139, distance: 0.5, phone: "+213 35 68 11 22",
    address: "6 Rue de la Liberté", city: "Bordj Bou Arréridj", wilaya: "Bordj Bou Arréridj", wilayaCode: 34,
    lat: 36.0720, lng: 4.7620, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-bba-002", name: "Dr. Saïd Benaissa", specialty: "Cardiologie", specialtyId: "cardiology",
    rating: 4.5, reviewCount: 62, distance: 1.8, phone: "+213 35 69 22 33",
    address: "17 Boulevard Mohamed V", city: "Bordj Bou Arréridj", wilaya: "Bordj Bou Arréridj", wilayaCode: 34,
    lat: 36.0780, lng: 4.7700, experience: 16, price: 3000, available: true, sector: "private",
    workingHours: makeHours("09:00", "17:00"),
  },

  // ─── M'SILA (W. 28) ───────────────────────────────────────────────
  {
    id: "d-msila-001", name: "Dr. Faiçal Hadjadj", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 143, distance: 0.6, phone: "+213 35 55 11 22",
    address: "12 Rue Kaci Aïssa", city: "M'Sila", wilaya: "M'Sila", wilayaCode: 28,
    lat: 35.7060, lng: 4.5440, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── DJELFA (W. 17) ───────────────────────────────────────────────
  {
    id: "d-djelfa-001", name: "Dr. Abdallah Djermouni", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 127, distance: 0.7, phone: "+213 27 88 11 22",
    address: "8 Boulevard Zighout Youcef", city: "Djelfa", wilaya: "Djelfa", wilayaCode: 17,
    lat: 34.6740, lng: 3.2630, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── LAGHOUAT (W. 3) ─────────────────────────────────────────────
  {
    id: "d-laghouat-001", name: "Dr. Fawzi Bentoumi", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 108, distance: 0.6, phone: "+213 29 91 11 22",
    address: "10 Rue Si El Haouès", city: "Laghouat", wilaya: "Laghouat", wilayaCode: 3,
    lat: 33.8000, lng: 2.8640, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-laghouat-002", name: "Dr. Farida Boukhari", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.5, reviewCount: 72, distance: 1.5, phone: "+213 29 92 22 33",
    address: "15 Cité 1000 Logements", city: "Laghouat", wilaya: "Laghouat", wilayaCode: 3,
    lat: 33.8050, lng: 2.8700, experience: 11, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── BISKRA (W. 7) ────────────────────────────────────────────────
  {
    id: "d-biskra-001", name: "Dr. Azziz Naoui", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 198, distance: 0.5, phone: "+213 33 74 11 22",
    address: "7 Avenue des Dattiers", city: "Biskra", wilaya: "Biskra", wilayaCode: 7,
    lat: 34.8500, lng: 5.7280, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-biskra-002", name: "Dr. Chahra Benmerzoug", specialty: "Dermatologie", specialtyId: "dermatology",
    rating: 4.6, reviewCount: 67, distance: 1.7, phone: "+213 33 75 22 33",
    address: "19 Rue des Palmiers", city: "Biskra", wilaya: "Biskra", wilayaCode: 7,
    lat: 34.8560, lng: 5.7350, experience: 9, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── EL OUED (W. 39) ─────────────────────────────────────────────
  {
    id: "d-eloued-001", name: "Dr. Moussa Ouled Aïssa", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 116, distance: 0.6, phone: "+213 32 21 11 22",
    address: "5 Rue des Roses", city: "El Oued", wilaya: "El Oued", wilayaCode: 39,
    lat: 33.3580, lng: 6.8630, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── OUARGLA (W. 30) ─────────────────────────────────────────────
  {
    id: "d-ouargla-001", name: "Dr. Rachid Hadj Aïssa", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 132, distance: 0.7, phone: "+213 29 70 11 22",
    address: "11 Rue du 1er Novembre", city: "Ouargla", wilaya: "Ouargla", wilayaCode: 30,
    lat: 31.9500, lng: 5.3240, experience: 13, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-ouargla-002", name: "Dr. Malika Benarous", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.5, reviewCount: 84, distance: 1.3, phone: "+213 29 71 22 33",
    address: "8 Cité SONATRACH", city: "Ouargla", wilaya: "Ouargla", wilayaCode: 30,
    lat: 31.9580, lng: 5.3300, experience: 10, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── GHARDAÏA (W. 47) ────────────────────────────────────────────
  {
    id: "d-ghardaia-001", name: "Dr. Ahmed Athmani", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 145, distance: 0.5, phone: "+213 29 86 11 22",
    address: "7 Boulevard Mohamed Saïd", city: "Ghardaïa", wilaya: "Ghardaïa", wilayaCode: 47,
    lat: 32.4910, lng: 3.6730, experience: 15, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-ghardaia-002", name: "Dr. Fatna Baâbache", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.6, reviewCount: 67, distance: 1.2, phone: "+213 29 87 22 33",
    address: "14 Rue du Ksar", city: "Ghardaïa", wilaya: "Ghardaïa", wilayaCode: 47,
    lat: 32.4970, lng: 3.6790, experience: 12, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── TOUGGOURT (W. 55) ───────────────────────────────────────────
  {
    id: "d-touggourt-001", name: "Dr. Kamel Belhadj", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 98, distance: 0.7, phone: "+213 29 65 11 22",
    address: "4 Rue des Palmiers", city: "Touggourt", wilaya: "Touggourt", wilayaCode: 55,
    lat: 33.1000, lng: 6.0670, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── ADRAR (W. 1) ────────────────────────────────────────────────
  {
    id: "d-adrar-001", name: "Dr. Mohamed Ould Braham", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 87, distance: 0.5, phone: "+213 49 96 11 22",
    address: "2 Place de l'Indépendance", city: "Adrar", wilaya: "Adrar", wilayaCode: 1,
    lat: 27.8740, lng: -0.2940, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TAMANRASSET (W. 11) ────────────────────────────────────────
  {
    id: "d-tamanrasset-001", name: "Dr. Ibrahim Ag Mohamed", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 76, distance: 0.6, phone: "+213 29 34 11 22",
    address: "8 Rue Tahat", city: "Tamanrasset", wilaya: "Tamanrasset", wilayaCode: 11,
    lat: 22.7850, lng: 5.5230, experience: 13, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── BÉCHAR (W. 8) ────────────────────────────────────────────────
  {
    id: "d-bechar-001", name: "Dr. Lotfi Benmoussa", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 101, distance: 0.7, phone: "+213 49 82 11 22",
    address: "10 Rue Houari Boumediène", city: "Béchar", wilaya: "Béchar", wilayaCode: 8,
    lat: 31.6170, lng: -2.2170, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-bechar-002", name: "Dr. Houria Benkhadda", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.5, reviewCount: 63, distance: 1.3, phone: "+213 49 83 22 33",
    address: "17 Cité DGSN", city: "Béchar", wilaya: "Béchar", wilayaCode: 8,
    lat: 31.6230, lng: -2.2100, experience: 9, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── EL BAYADH (W. 32) ──────────────────────────────────────────
  {
    id: "d-elbayadh-001", name: "Dr. Salim Khelifa", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 89, distance: 0.6, phone: "+213 49 78 11 22",
    address: "6 Rue des Moudjahidine", city: "El Bayadh", wilaya: "El Bayadh", wilayaCode: 32,
    lat: 33.6830, lng: 1.0180, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TISSEMSILT (W. 38) ─────────────────────────────────────────
  {
    id: "d-tissemsilt-001", name: "Dr. Abdelkrim Bouzeriba", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 94, distance: 0.5, phone: "+213 46 76 11 22",
    address: "7 Rue Commandant Abdelkader", city: "Tissemsilt", wilaya: "Tissemsilt", wilayaCode: 38,
    lat: 35.6070, lng: 1.8120, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── NAÂMA (W. 45) ────────────────────────────────────────────────
  {
    id: "d-naama-001", name: "Dr. Brahim Ould Khelifa", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 78, distance: 0.7, phone: "+213 49 72 11 22",
    address: "5 Boulevard de l'Indépendance", city: "Naâma", wilaya: "Naâma", wilayaCode: 45,
    lat: 33.2670, lng: -0.3170, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── AÏN TÉMOUCHENT (W. 46) ────────────────────────────────────
  {
    id: "d-aintemouch-001", name: "Dr. Hafida Benchikh", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 113, distance: 0.6, phone: "+213 43 60 11 22",
    address: "9 Rue Si Allal", city: "Aïn Témouchent", wilaya: "Aïn Témouchent", wilayaCode: 46,
    lat: 35.2980, lng: -1.1390, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── RELIZANE (W. 48) ─────────────────────────────────────────────
  {
    id: "d-relizane-001", name: "Dr. Abdelaziz Amraoui", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 127, distance: 0.5, phone: "+213 46 90 11 22",
    address: "11 Rue de la Révolution", city: "Relizane", wilaya: "Relizane", wilayaCode: 48,
    lat: 35.7370, lng: 0.5560, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-relizane-002", name: "Dr. Zakia Benrekia", specialty: "Gynécologie", specialtyId: "gynecology",
    rating: 4.5, reviewCount: 71, distance: 1.4, phone: "+213 46 91 22 33",
    address: "18 Cité 700 Logements", city: "Relizane", wilaya: "Relizane", wilayaCode: 48,
    lat: 35.7430, lng: 0.5620, experience: 10, price: 2500, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── SAÏDA (W. 20) ────────────────────────────────────────────────
  {
    id: "d-saida-001", name: "Dr. Hamid Mekhloufi", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 118, distance: 0.6, phone: "+213 48 74 11 22",
    address: "6 Rue du Hadj Tahar", city: "Saïda", wilaya: "Saïda", wilayaCode: 20,
    lat: 34.8300, lng: 0.1510, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── CHLEF (W. 2) ─────────────────────────────────────────────────
  {
    id: "d-chlef-001", name: "Dr. Nabil Bouali", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.4, reviewCount: 187, distance: 0.5, phone: "+213 27 72 11 22",
    address: "7 Rue Larbi Tebessi", city: "Chlef", wilaya: "Chlef", wilayaCode: 2,
    lat: 36.1650, lng: 1.3300, experience: 12, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
  {
    id: "d-chlef-002", name: "Dr. Nacira Khelloufi", specialty: "Pédiatrie", specialtyId: "pediatrics",
    rating: 4.6, reviewCount: 95, distance: 1.5, phone: "+213 27 73 22 33",
    address: "21 Boulevard Zouaoui", city: "Chlef", wilaya: "Chlef", wilayaCode: 2,
    lat: 36.1710, lng: 1.3370, experience: 8, price: 2000, available: true, sector: "private",
    workingHours: makeHours("09:00", "18:00"),
  },

  // ─── ILLIZI (W. 33) ──────────────────────────────────────────────
  {
    id: "d-illizi-001", name: "Dr. Amirou Ag Baye", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 45, distance: 0.8, phone: "+213 29 55 11 22",
    address: "3 Rue de l'Hôpital", city: "Illizi", wilaya: "Illizi", wilayaCode: 33,
    lat: 26.5070, lng: 8.4830, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TINDOUF (W. 37) ─────────────────────────────────────────────
  {
    id: "d-tindouf-001", name: "Dr. Lahcen Ould Cheikh", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 38, distance: 0.9, phone: "+213 49 92 11 22",
    address: "5 Rue Houari Boumediène", city: "Tindouf", wilaya: "Tindouf", wilayaCode: 37,
    lat: 27.6730, lng: -8.1380, experience: 11, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── TIMIMOUN (W. 49) ────────────────────────────────────────────
  {
    id: "d-timimoun-001", name: "Dr. Ali Chenna", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 51, distance: 0.7, phone: "+213 49 97 11 22",
    address: "4 Rue de la Ksour", city: "Timimoun", wilaya: "Timimoun", wilayaCode: 49,
    lat: 29.2630, lng: 0.2410, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── IN SALAH (W. 53) ─────────────────────────────────────────────
  {
    id: "d-insalah-001", name: "Dr. Moussa Kherchi", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 42, distance: 0.6, phone: "+213 29 47 11 22",
    address: "6 Rue des Dunes", city: "In Salah", wilaya: "In Salah", wilayaCode: 53,
    lat: 27.1970, lng: 2.4620, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── DJANET (W. 56) ──────────────────────────────────────────────
  {
    id: "d-djanet-001", name: "Dr. Ihebbene Ag Mohamed", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 34, distance: 0.8, phone: "+213 29 57 11 22",
    address: "2 Rue du Tassili", city: "Djanet", wilaya: "Djanet", wilayaCode: 56,
    lat: 24.5550, lng: 9.4840, experience: 8, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── OULED DJELLAL (W. 51) ────────────────────────────────────────
  {
    id: "d-ouleddjellal-001", name: "Dr. Brahim Boudia", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.3, reviewCount: 67, distance: 0.6, phone: "+213 33 62 11 22",
    address: "8 Rue de la République", city: "Ouled Djellal", wilaya: "Ouled Djellal", wilayaCode: 51,
    lat: 34.4170, lng: 5.0730, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── EL M'GHAIR (W. 57) ──────────────────────────────────────────
  {
    id: "d-elmghair-001", name: "Dr. Khalid Senoussi", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 48, distance: 0.7, phone: "+213 32 45 11 22",
    address: "5 Cité des Fonctionnaires", city: "El M'Ghair", wilaya: "El M'Ghair", wilayaCode: 57,
    lat: 33.9520, lng: 5.9230, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── EL MENIAA (W. 58) ────────────────────────────────────────────
  {
    id: "d-elmeniaa-001", name: "Dr. Abdou Hadj Belgacem", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 41, distance: 0.8, phone: "+213 29 89 11 22",
    address: "3 Rue des Dattes", city: "El Meniaa", wilaya: "El Meniaa", wilayaCode: 58,
    lat: 30.5930, lng: 2.8800, experience: 10, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── BÉNI ABBÈS (W. 52) ───────────────────────────────────────────
  {
    id: "d-beniabbes-001", name: "Dr. Mohamed Benchekroun", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.2, reviewCount: 39, distance: 0.7, phone: "+213 49 88 11 22",
    address: "6 Rue de l'Oasis", city: "Béni Abbès", wilaya: "Béni Abbès", wilayaCode: 52,
    lat: 30.1290, lng: -2.1680, experience: 9, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── IN GUEZZAM (W. 54) ───────────────────────────────────────────
  {
    id: "d-inguezzam-001", name: "Dr. Taghat Ag Ihou", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.1, reviewCount: 22, distance: 0.9, phone: "+213 29 58 11 22",
    address: "2 Rue de la Frontière", city: "In Guezzam", wilaya: "In Guezzam", wilayaCode: 54,
    lat: 19.5630, lng: 5.7690, experience: 7, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },

  // ─── BORDJ BADJI MOKHTAR (W. 50) ───────────────────────────────
  {
    id: "d-bbm-001", name: "Dr. Sidi Mohamed Oumimoun", specialty: "Médecine Générale", specialtyId: "general",
    rating: 4.1, reviewCount: 19, distance: 1.0, phone: "+213 49 98 11 22",
    address: "4 Rue de l'Hôpital", city: "Bordj Badji Mokhtar", wilaya: "Bordj Badji Mokhtar", wilayaCode: 50,
    lat: 21.3290, lng: 0.9490, experience: 8, price: 1200, available: true, sector: "public",
    workingHours: makeHalfDay(),
  },
];

export const MOCK_HOSPITALS: Hospital[] = [
  { id: "h1", name: "CHU Mustapha Pacha", type: "hospital", rating: 4.2, distance: 1.5, phone: "+213 21 23 56 00", address: "Place du 1er Mai", city: "Sidi M'hamed", wilaya: "Alger", wilayaCode: 16, lat: 36.7397, lng: 3.0636, emergency: true, specialties: ["Urgences", "Chirurgie", "Cardiologie", "Neurologie"] },
  { id: "h2", name: "CHU Beni Messous", type: "hospital", rating: 4.1, distance: 8.2, phone: "+213 21 93 10 10", address: "Route de Beni Messous", city: "Beni Messous", wilaya: "Alger", wilayaCode: 16, lat: 36.7800, lng: 3.0100, emergency: true, specialties: ["Cardiologie", "Chirurgie", "Pédiatrie", "Maternité"] },
  { id: "h3", name: "Clinique El Azhar", type: "clinic", rating: 4.5, distance: 0.9, phone: "+213 21 67 89 12", address: "Rue des Frères Aissou", city: "Ben Aknoun", wilaya: "Alger", wilayaCode: 16, lat: 36.7668, lng: 3.0185, emergency: false, specialties: ["Chirurgie", "Maternité", "Pédiatrie"] },
  { id: "h4", name: "Hôpital Nefissa Hamoud", type: "hospital", rating: 4.0, distance: 2.8, phone: "+213 21 50 11 22", address: "Rue Hassiba Ben Bouali", city: "Alger Centre", wilaya: "Alger", wilayaCode: 16, lat: 36.7289, lng: 3.0876, emergency: true, specialties: ["Maternité", "Pédiatrie", "Gynécologie"] },
  { id: "h5", name: "CHU d'Oran", type: "hospital", rating: 4.1, distance: 2.1, phone: "+213 41 41 27 27", address: "Rue Larbi Tebessi", city: "Oran", wilaya: "Oran", wilayaCode: 31, lat: 35.7002, lng: -0.6450, emergency: true, specialties: ["Urgences", "Chirurgie", "Cardiologie", "Neurologie"] },
  { id: "h6", name: "Clinique Sabaa", type: "clinic", rating: 4.4, distance: 1.2, phone: "+213 41 53 22 33", address: "15 Rue des Orangers", city: "Oran", wilaya: "Oran", wilayaCode: 31, lat: 35.7050, lng: -0.6300, emergency: false, specialties: ["Chirurgie Esthétique", "Ophtalmologie", "ORL"] },
  { id: "h7", name: "CHU Ben Badis", type: "hospital", rating: 4.0, distance: 3.5, phone: "+213 31 92 88 10", address: "Route de Ain El Bey", city: "Constantine", wilaya: "Constantine", wilayaCode: 25, lat: 36.3600, lng: 6.5900, emergency: true, specialties: ["Urgences", "Cardiologie", "Neurologie", "Chirurgie"] },
  { id: "h8", name: "CHU Ibn Sina Annaba", type: "hospital", rating: 4.1, distance: 2.0, phone: "+213 38 86 66 66", address: "Rue de l'ALN", city: "Annaba", wilaya: "Annaba", wilayaCode: 23, lat: 36.9050, lng: 7.7600, emergency: true, specialties: ["Urgences", "Cardiologie", "Chirurgie", "Maternité"] },
  { id: "h9", name: "CHU Saâdna Abdesslam", type: "hospital", rating: 4.0, distance: 2.5, phone: "+213 36 90 10 10", address: "Route El Bez", city: "Sétif", wilaya: "Sétif", wilayaCode: 19, lat: 36.1700, lng: 5.3900, emergency: true, specialties: ["Urgences", "Chirurgie", "Pédiatrie", "Cardiologie"] },
  { id: "h10", name: "CHU de Batna", type: "hospital", rating: 4.0, distance: 1.8, phone: "+213 33 86 22 00", address: "Rue Chahid Boukhlouf", city: "Batna", wilaya: "Batna", wilayaCode: 5, lat: 35.5600, lng: 6.1600, emergency: true, specialties: ["Urgences", "Chirurgie", "Gynécologie", "Pédiatrie"] },
  { id: "h11", name: "CHU Khelil Amrane", type: "hospital", rating: 4.0, distance: 2.0, phone: "+213 34 22 55 66", address: "Avenue Amirouche", city: "Béjaïa", wilaya: "Béjaïa", wilayaCode: 6, lat: 36.7400, lng: 5.0500, emergency: true, specialties: ["Urgences", "Chirurgie", "Neurologie", "Gynécologie"] },
  { id: "h12", name: "CHU Nedir Mohamed", type: "hospital", rating: 4.1, distance: 1.7, phone: "+213 26 22 11 11", address: "Campus Universitaire", city: "Tizi Ouzou", wilaya: "Tizi Ouzou", wilayaCode: 15, lat: 36.7100, lng: 4.0350, emergency: true, specialties: ["Urgences", "Chirurgie", "Pédiatrie", "Cardiologie"] },
  { id: "h13", name: "CHU de Tlemcen", type: "hospital", rating: 4.0, distance: 2.3, phone: "+213 43 26 56 56", address: "Rue du Dr Tidjani Damerdji", city: "Tlemcen", wilaya: "Tlemcen", wilayaCode: 13, lat: 34.8750, lng: -1.3200, emergency: true, specialties: ["Urgences", "Cardiologie", "Chirurgie", "Gynécologie"] },
  { id: "h14", name: "EHS Psychiatrie Blida", type: "hospital", rating: 4.2, distance: 1.5, phone: "+213 25 41 40 80", address: "Rue du 20 Août 1956", city: "Blida", wilaya: "Blida", wilayaCode: 9, lat: 36.4700, lng: 2.8280, emergency: false, specialties: ["Psychiatrie", "Addictologie", "Neurologie"] },
  { id: "h15", name: "Clinique Ennasr Oran", type: "clinic", rating: 4.3, distance: 3.1, phone: "+213 41 44 55 66", address: "Cité Petit Lac", city: "Bir El Djir", wilaya: "Oran", wilayaCode: 31, lat: 35.7300, lng: -0.5900, emergency: false, specialties: ["Chirurgie", "Maternité", "Cardiologie"] },
];

export const MOCK_LABS: Lab[] = [
  { id: "l1", name: "Labo Pasteur Alger", category: "biochemistry", rating: 4.7, distance: 0.6, phone: "+213 21 45 67 89", address: "8 Rue Pasteur", city: "Alger Centre", wilaya: "Alger", wilayaCode: 16, lat: 36.7365, lng: 3.0863, services: ["NFS", "Glycémie", "Cholestérol", "Urée", "Créatinine", "Ionogramme"], openingTime: "07:00", closingTime: "18:00" },
  { id: "l2", name: "Centre d'Imagerie Médicale El Biar", category: "radiology", rating: 4.8, distance: 1.8, phone: "+213 21 56 78 90", address: "45 Avenue Souidani Boudjemaa", city: "El Biar", wilaya: "Alger", wilayaCode: 16, lat: 36.7640, lng: 3.0342, services: ["IRM", "Scanner CT", "Radiographie", "Échographie", "Mammographie"], openingTime: "08:00", closingTime: "20:00" },
  { id: "l3", name: "BioAnalyse Lab Bouzaréah", category: "hematology", rating: 4.6, distance: 1.1, phone: "+213 21 34 56 78", address: "12 Cité des Orangers", city: "Bouzaréah", wilaya: "Alger", wilayaCode: 16, lat: 36.7800, lng: 3.0100, services: ["Hémogramme", "Groupe Sanguin", "TP", "TCK", "Fer Sérique"], openingTime: "07:30", closingTime: "17:30" },
  { id: "l4", name: "GenLab Algérie", category: "molecular", rating: 4.9, distance: 4.2, phone: "+213 21 78 90 12", address: "Pôle Scientifique Sidi Abdallah", city: "Rahmania", wilaya: "Alger", wilayaCode: 16, lat: 36.7100, lng: 2.9300, services: ["PCR", "Tests Génétiques", "Biologie Moléculaire", "Diagnostics Infectieux"], openingTime: "08:00", closingTime: "17:00" },
  { id: "l5", name: "Labo Al Shifa Oran", category: "biochemistry", rating: 4.6, distance: 0.8, phone: "+213 41 40 23 45", address: "22 Rue des Orangers", city: "Oran", wilaya: "Oran", wilayaCode: 31, lat: 35.7000, lng: -0.6350, services: ["Bilan Hépatique", "Bilan Rénal", "Glycémie", "Lipidogramme", "NFS"], openingTime: "07:00", closingTime: "18:00" },
  { id: "l6", name: "Centre Imagerie Constantine", category: "radiology", rating: 4.7, distance: 1.4, phone: "+213 31 93 45 67", address: "8 Rue de l'Indépendance", city: "Constantine", wilaya: "Constantine", wilayaCode: 25, lat: 36.3650, lng: 6.6200, services: ["IRM", "Scanner CT", "Panoramique Dentaire", "Radiographie"], openingTime: "08:00", closingTime: "19:00" },
  { id: "l7", name: "Labo Biomed Annaba", category: "biochemistry", rating: 4.5, distance: 1.0, phone: "+213 38 87 34 56", address: "14 Boulevard Belaïd Abdesslam", city: "Annaba", wilaya: "Annaba", wilayaCode: 23, lat: 36.8970, lng: 7.7700, services: ["NFS", "CRP", "VS", "Glycémie", "Cholestérol"], openingTime: "07:30", closingTime: "17:30" },
  { id: "l8", name: "Labo Sétif Centre", category: "hematology", rating: 4.4, distance: 0.7, phone: "+213 36 91 45 67", address: "5 Place de la Gare", city: "Sétif", wilaya: "Sétif", wilayaCode: 19, lat: 36.1870, lng: 5.4060, services: ["Hémogramme", "Bilan Coagulation", "Groupe Sanguin", "Fer Sérique"], openingTime: "07:00", closingTime: "17:00" },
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
