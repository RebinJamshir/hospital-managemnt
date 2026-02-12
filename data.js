export const patients = [
  {
    id: 'p1',
    name: 'Sarah Jenkins',
    age: 28,
    lastVisit: '2023-09-12',
    condition: 'Migraine',
    avatar: 'SJ',
    initials: 'SJ'
  },
  {
    id: 'p2',
    name: 'Michael Chen',
    age: 45,
    lastVisit: '2023-10-01',
    condition: 'Hypertension',
    avatar: 'MC',
    initials: 'MC'
  },
  {
    id: 'p3',
    name: 'Emma Wilson',
    age: 32,
    lastVisit: '2023-10-15',
    condition: 'Routine Checkup',
    avatar: 'EW',
    initials: 'EW'
  },
  {
    id: 'p4',
    name: 'James Rodriguez',
    age: 50,
    lastVisit: '2023-08-20',
    condition: 'Diabetes Type 2',
    avatar: 'JR',
    initials: 'JR'
  },
  {
    id: 'p5',
    name: 'John Doe',
    age: 38,
    lastVisit: '2023-06-15',
    condition: 'Flu',
    avatar: 'JD',
    initials: 'JD'
  }
];

export const appointments = [
  {
    id: 'a1',
    token: 1,
    patientId: 'p1',
    patientName: 'Sarah Jenkins',
    time: '09:00',
    status: 'completed',
    type: 'Consultation'
  },
  {
    id: 'a2',
    token: 2,
    patientId: 'p2',
    patientName: 'Michael Chen',
    time: '09:15',
    status: 'completed',
    type: 'Follow-up'
  },
  {
    id: 'a3',
    token: 3,
    patientId: 'p3',
    patientName: 'Emma Wilson',
    time: '09:30',
    status: 'serving',
    type: 'Checkup'
  },
  {
    id: 'a4',
    token: 4,
    patientId: 'p4',
    patientName: 'James Rodriguez',
    time: '09:45',
    status: 'waiting',
    type: 'Consultation'
  },
  {
    id: 'a5',
    token: 5,
    patientId: 'p5',
    patientName: 'John Doe', // The logged in patient
    time: '10:00',
    status: 'pending',
    type: 'Lab Review'
  },
  {
    id: 'a6',
    token: 6,
    patientId: 'p1', // Re-visit? Just mock data
    patientName: 'Alice Springs',
    time: '10:15',
    status: 'pending',
    type: 'New Patient'
  }
];
