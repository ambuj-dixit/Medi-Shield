import { User, Patient, LabResult, Alert, Device } from '@/types';

export const mockUsers: User[] = [
  { id: 'U1', email: 'admin@hospital.local', role: 'admin', name: 'Dr. Admin User' },
  { id: 'U2', email: 'nurse@hospital.local', role: 'nursing', name: 'Nurse Priya Sharma' },
  { id: 'U3', email: 'lab@hospital.local', role: 'lab', name: 'Lab Tech Arjun' },
  { id: 'U4', email: 'respond@hospital.local', role: 'response', name: 'Response Lead Kavita' }
];

export const mockPatients: Patient[] = [
  { 
    id: 'P101', 
    mrn: 'MRN0001', 
    name: 'Riya Sharma', 
    ward: 'ICU', 
    room: '101', 
    status: 'Isolated', 
    lastMDR: 'Klebsiella - 2025-10-12', 
    deviceId: 'D001',
    admissionDate: '2025-10-10',
    dob: '1985-03-15'
  },
  { 
    id: 'P102', 
    mrn: 'MRN0002', 
    name: 'Aman Patel', 
    ward: 'Cardiology', 
    room: '210', 
    status: 'Active', 
    lastMDR: 'None', 
    deviceId: 'D002',
    admissionDate: '2025-10-11',
    dob: '1972-08-22'
  },
  { 
    id: 'P103', 
    mrn: 'MRN0003', 
    name: 'Sara Khan', 
    ward: 'Oncology', 
    room: '305', 
    status: 'MDR Positive', 
    lastMDR: 'MRSA - 2025-10-10', 
    deviceId: null,
    admissionDate: '2025-10-08',
    dob: '1990-12-05'
  },
  { 
    id: 'P104', 
    mrn: 'MRN0004', 
    name: 'Vikram Singh', 
    ward: 'ICU', 
    room: '102', 
    status: 'Active', 
    lastMDR: 'None', 
    deviceId: 'D003',
    admissionDate: '2025-10-12',
    dob: '1965-06-18'
  },
  { 
    id: 'P105', 
    mrn: 'MRN0005', 
    name: 'Meera Reddy', 
    ward: 'Cardiology', 
    room: '211', 
    status: 'Active', 
    lastMDR: 'None', 
    deviceId: 'D004',
    admissionDate: '2025-10-13',
    dob: '1988-01-30'
  }
];

export const mockLabResults: LabResult[] = [
  { 
    id: 'L201', 
    mrn: 'MRN0001', 
    patient: 'Riya Sharma', 
    organism: 'Klebsiella pneumoniae', 
    resistance: 'R to Carbapenems', 
    date: '2025-10-12', 
    uploadedBy: 'lab@hospital.local' 
  },
  { 
    id: 'L202', 
    mrn: 'MRN0003', 
    patient: 'Sara Khan', 
    organism: 'MRSA', 
    resistance: 'R to Methicillin', 
    date: '2025-10-10', 
    uploadedBy: 'lab@hospital.local' 
  },
  { 
    id: 'L203', 
    mrn: 'MRN0002', 
    patient: 'Aman Patel', 
    organism: 'E. coli', 
    resistance: 'Susceptible', 
    date: '2025-10-11', 
    uploadedBy: 'lab@hospital.local' 
  }
];

export const mockAlerts: Alert[] = [
  { 
    id: 'A301', 
    type: 'Cluster Detected', 
    organism: 'Klebsiella pneumoniae', 
    ward: 'ICU', 
    severity: 'High', 
    patients: ['P101', 'P104'], 
    createdAt: '2025-10-12T10:00:00Z',
    status: 'pending'
  },
  { 
    id: 'A302', 
    type: 'MDR Positive', 
    organism: 'MRSA', 
    ward: 'Oncology', 
    severity: 'Critical', 
    patients: ['P103'], 
    createdAt: '2025-10-10T14:30:00Z',
    status: 'acknowledged'
  },
  { 
    id: 'A303', 
    type: 'Contact Tracing', 
    organism: 'Klebsiella pneumoniae', 
    ward: 'ICU', 
    severity: 'Medium', 
    patients: ['P101'], 
    createdAt: '2025-10-13T08:15:00Z',
    status: 'pending'
  }
];

export const mockDevices: Device[] = [
  { id: 'D001', tag: 'BAND-001', status: 'assigned', assignedTo: 'P101', batteryLevel: 85 },
  { id: 'D002', tag: 'BAND-002', status: 'assigned', assignedTo: 'P102', batteryLevel: 92 },
  { id: 'D003', tag: 'BAND-003', status: 'assigned', assignedTo: 'P104', batteryLevel: 78 },
  { id: 'D004', tag: 'BAND-004', status: 'assigned', assignedTo: 'P105', batteryLevel: 65 },
  { id: 'D005', tag: 'BAND-005', status: 'available', assignedTo: null, batteryLevel: 100 },
  { id: 'D006', tag: 'BAND-006', status: 'available', assignedTo: null, batteryLevel: 100 },
  { id: 'D007', tag: 'BAND-007', status: 'charging', assignedTo: null, batteryLevel: 45 },
  { id: 'D008', tag: 'BAND-008', status: 'lost', assignedTo: null, batteryLevel: 0 }
];

// Mock credentials for testing
export const mockCredentials = {
  'admin@hospital.local': 'admin123',
  'nurse@hospital.local': 'nurse123',
  'lab@hospital.local': 'lab123',
  'respond@hospital.local': 'respond123'
};
