export type Role = 'admin' | 'nursing' | 'lab' | 'response';

export interface User {
  id: string;
  email: string;
  role: Role;
  name: string;
}

export interface Patient {
  id: string;
  mrn: string;
  name: string;
  ward: string;
  room: string;
  status: 'Active' | 'Isolated' | 'MDR Positive';
  lastMDR: string;
  deviceId: string | null;
  admissionDate?: string;
  dob?: string;
}

export interface LabResult {
  id: string;
  mrn: string;
  patient: string;
  organism: string;
  resistance: string;
  date: string;
  uploadedBy: string;
}

export interface Alert {
  id: string;
  type: string;
  organism: string;
  ward: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  patients: string[];
  createdAt: string;
  status?: 'pending' | 'acknowledged' | 'resolved';
}

export interface Device {
  id: string;
  tag: string;
  status: 'assigned' | 'available' | 'charging' | 'lost';
  assignedTo: string | null;
  batteryLevel?: number;
}

export interface Task {
  id: string;
  alertId: string;
  title: string;
  description: string;
  assignedTo: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: string;
  completedAt?: string;
}
