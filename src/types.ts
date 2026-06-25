export interface Staff {
  id: string;
  name: string;
  role: string;
  specialization: string;
  status: 'Aktif' | 'Cuti' | 'Piket';
  image?: string;
  nip?: string;
  strNumber?: string;
  education?: string;
  schedule?: string;
  email?: string;
  phone?: string;
  skills?: string[];
  bio?: string;
}

export interface ProgramPuskesmas {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export interface QueueTicket {
  id: string;
  ticketNumber: string; // e.g. A-024, B-005
  patientName: string;
  nik: string;
  clinic: 'Poli Umum' | 'Poli Gigi' | 'Poli KIA' | 'Poli Lansia';
  timestamp: string;
  status: 'Menunggu' | 'Dipanggil' | 'Selesai' | 'Batal';
  estimatedTime: string;
}

export interface Prescription {
  medicineId: string;
  medicineName: string;
  dosage: string; // e.g. "3x1 sehari sesudah makan"
  quantity: number;
}

export interface MedicalRecord {
  id: string;
  patientName: string;
  nik: string;
  dob: string;
  gender: 'Laki-laki' | 'Perempuan';
  visitDate: string;
  clinic: string;
  diagnosis: string;
  doctorName: string;
  systole: number;
  diastole: number;
  temperature: number;
  weight: number;
  notes: string;
  prescriptions: Prescription[];
  satuSehatId?: string;
  satuSehatSyncedAt?: string;
}

export interface Medicine {
  id: string;
  name: string;
  code: string; // e.g., OB-001
  category: 'Keras' | 'Bebas' | 'Bebas Terbatas' | 'Nutrisi/Vitamin';
  stock: number;
  minStock: number;
  unit: string; // e.g. "Tablet", "Botol", "Kapsul"
  expiryDate: string;
  price: number;
  supplier: string;
}

export interface HealthArticle {
  id: string;
  title: string;
  category: 'Tips Kesehatan' | 'Imunisasi' | 'Wabah' | 'Informasi Umum';
  excerpt: string;
  content: string;
  publishedAt: string;
  author: string;
  readTime: string;
}

export interface SatuSehatLog {
  id: string;
  timestamp: string;
  resourceType: 'Patient' | 'Encounter' | 'Observation' | 'MedicationRequest';
  action: 'CREATE' | 'UPDATE' | 'SYNC';
  resourceId: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  message: string;
  payload: string; // JSON string format
}
