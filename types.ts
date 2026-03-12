export interface Event {
  id: number;
  name: string;
  type: 'sport' | 'technical' | 'non-technical' | 'special' | 'cultural' | 'traditional';
  rules: string;
  venue: string;
  date: string;
  time: string;
  description: string;
  student_coordinator?: string;
  faculty_coordinator?: string;
}

export interface Coordinator {
  id: number;
  name: string;
  type: 'Faculty' | 'Student';
  contact: string;
  department: string;
  designation: string;
}

export interface Registration {
  id: number;
  student_name: string;
  college_id: string;
  contact_number: string;
  branch: string;
  year: string;
  event_id: number;
  event_name?: string;
  unique_reg_id: string;
  metadata: Record<string, string>;
}
