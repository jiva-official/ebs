// Type definitions converted to JSDoc comments for reference
// These can be used with @typedef in JSDoc or for reference

// Donor type definition
// {
//   id: string,
//   name: string,
//   email: string, 
//   phone: string,
//   bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-',
//   age: number,
//   address: string,
//   city: string,
//   state: string,
//   lastDonated?: string,
//   isAvailable: boolean,
//   registrationDate: string,
//   emergencyContact?: string
// }

export interface Camp {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  address: string;
  organizer: string;
  contactNumber: string;
  description: string;
  registeredDonors: string[];
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface Slide {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  buttonText?: string;
  buttonLink?: string;
  isActive: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  publishDate: string;
  author: string;
  imageUrl?: string;
  isUrgent?: boolean;
}

export interface UrgentAlert {
  id: string;
  bloodGroup: string;
  urgency: 'critical' | 'urgent' | 'moderate';
  patientName: string;
  hospitalName: string;
  contactNumber: string;
  location: string;
  description: string;
  createdDate: string;
  unitsNeeded: number;
}

export interface AuthSession {
  token: string;
  user: {
    id: string;
    username: string;
    role: 'admin' | 'donor';
    name: string;
  };
  expiresAt: string;
}

export interface DonationCertificate {
  id: string;
  donorId: string;
  donorName: string;
  donationDate: string;
  bloodGroup: string;
  certificateNumber: string;
  issuedBy: string;
  ngoName: string;
}