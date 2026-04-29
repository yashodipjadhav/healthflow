// src/types/index.ts

export interface Patient {
  id: string
  name: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  bloodType: string
  condition: string
  status: 'Critical' | 'Stable' | 'Recovering' | 'Discharged'
  ward: string
  admittedDate: string
  doctor: string
  avatar: string
  vitals: {
    heartRate: number
    bloodPressure: string
    temperature: number
    oxygen: number
  }
  lastVisit: string
  nextAppointment: string
  insurance: string
  phone: string
  email: string
  allergies: string[]
  medications: string[]
}

export interface Notification {
  id: string
  type: 'alert' | 'info' | 'success' | 'warning'
  title: string
  message: string
  timestamp: string
  read: boolean
}

export interface DashboardStat {
  label: string
  value: string | number
  change: number
  changeType: 'increase' | 'decrease'
  unit?: string
}
