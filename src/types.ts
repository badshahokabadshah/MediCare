export interface User {
  id: string;
  email: string;
  name: string;
  role: 'patient' | 'doctor' | 'admin';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  availability: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  contact: string;
  doctorName: string;
  doctorId: string;
  date: string;
  time: string;
  patientId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface Blog {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  image: string;
}
