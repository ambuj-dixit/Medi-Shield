import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockPatients, mockLabResults, mockAlerts, mockDevices, mockUsers } from '@/data/mockData';
import { Patient, LabResult, Alert, Device, User } from '@/types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Patients
export const usePatients = () => {
  return useQuery({
    queryKey: ['patients'],
    queryFn: async () => {
      await delay(300);
      return mockPatients;
    }
  });
};

export const usePatient = (id: string) => {
  return useQuery({
    queryKey: ['patient', id],
    queryFn: async () => {
      await delay(200);
      return mockPatients.find(p => p.id === id);
    }
  });
};

// Lab Results
export const useLabResults = () => {
  return useQuery({
    queryKey: ['labResults'],
    queryFn: async () => {
      await delay(300);
      return mockLabResults;
    }
  });
};

// Alerts
export const useAlerts = () => {
  return useQuery({
    queryKey: ['alerts'],
    queryFn: async () => {
      await delay(300);
      return mockAlerts;
    }
  });
};

// Devices
export const useDevices = () => {
  return useQuery({
    queryKey: ['devices'],
    queryFn: async () => {
      await delay(300);
      return mockDevices;
    }
  });
};

// Users
export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      await delay(300);
      return mockUsers;
    }
  });
};

// Mutations
export const useAddPatient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (patient: Omit<Patient, 'id'>) => {
      await delay(500);
      const newPatient = { ...patient, id: `P${Date.now()}` };
      mockPatients.push(newPatient);
      return newPatient;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'] });
    }
  });
};

export const useUpdatePatient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (patient: Patient) => {
      await delay(500);
      const index = mockPatients.findIndex(p => p.id === patient.id);
      if (index !== -1) {
        mockPatients[index] = patient;
      }
      return patient;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'] });
    }
  });
};

export const useAddLabResult = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (result: Omit<LabResult, 'id'>) => {
      await delay(500);
      const newResult = { ...result, id: `L${Date.now()}` };
      mockLabResults.push(newResult);
      return newResult;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['labResults'] });
    }
  });
};

export const useUpdateAlert = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (alert: Alert) => {
      await delay(500);
      const index = mockAlerts.findIndex(a => a.id === alert.id);
      if (index !== -1) {
        mockAlerts[index] = alert;
      }
      return alert;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alerts'] });
    }
  });
};
