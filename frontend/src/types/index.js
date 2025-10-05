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

// Additional type definitions for reference:

// Camp: { id, name, date, time, location, address, organizer, contactNumber, description, registeredDonors: string[], status: 'upcoming' | 'ongoing' | 'completed' }
// Slide: { id, title, description, imageUrl, buttonText?, buttonLink?, isActive }
// NewsItem: { id, title, content, publishDate, author, imageUrl?, isUrgent? }
// UrgentAlert: { id, bloodGroup, urgency: 'critical' | 'urgent' | 'moderate', patientName, hospitalName, contactNumber, location, description, createdDate, unitsNeeded }
// AuthSession: { token, user: { id, username, role: 'admin' | 'donor', name }, expiresAt }
// DonationCertificate: { id, donorId, donorName, donationDate, bloodGroup, certificateNumber, issuedBy, ngoName }

// This file serves as type reference for the JavaScript implementation