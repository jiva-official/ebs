import { Donor, Camp, Slide, NewsItem, UrgentAlert } from '../types';

export const mockDonors: Donor[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91-9876543210',
    bloodGroup: 'O+',
    age: 28,
    address: '123 Main Street',
    city: 'Agartala',
    state: 'Tripura',
    lastDonated: '2024-06-15',
    isAvailable: true,
    registrationDate: '2024-01-15',
    emergencyContact: '+91-9876543211'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91-9876543212',
    bloodGroup: 'A+',
    age: 32,
    address: '456 Park Avenue',
    city: 'Dharmanagar',
    state: 'Tripura',
    lastDonated: '2024-05-20',
    isAvailable: true,
    registrationDate: '2024-02-10',
    emergencyContact: '+91-9876543213'
  },
  {
    id: '3',
    name: 'Amit Das',
    email: 'amit.das@email.com',
    phone: '+91-9876543214',
    bloodGroup: 'B-',
    age: 25,
    address: '789 College Road',
    city: 'Udaipur',
    state: 'Tripura',
    isAvailable: false,
    registrationDate: '2024-03-05',
    emergencyContact: '+91-9876543215'
  }
];

export const mockCamps: Camp[] = [
  {
    id: '1',
    name: 'Blood Donation Drive 2024',
    date: '2024-12-15',
    time: '09:00 AM - 05:00 PM',
    location: 'City Community Hall',
    address: 'MBB College Road, Agartala, Tripura',
    organizer: 'Emergency Blood Service',
    contactNumber: '+91-9876543220',
    description: 'Join us for our annual blood donation drive to help save lives in our community.',
    registeredDonors: ['1', '2'],
    status: 'upcoming'
  },
  {
    id: '2',
    name: 'Emergency Collection Camp',
    date: '2024-12-20',
    time: '10:00 AM - 03:00 PM',
    location: 'Tripura Medical College',
    address: 'TMC Campus, Hapania, Agartala',
    organizer: 'Ray of Life NGO',
    contactNumber: '+91-9876543221',
    description: 'Special emergency collection to meet urgent blood requirements.',
    registeredDonors: ['3'],
    status: 'upcoming'
  }
];

export const mockSlides: Slide[] = [
  {
    id: '1',
    title: 'Save Lives Through Blood Donation',
    description: 'Join Emergency Blood Service in our mission to provide life-saving blood to those in need. Every donation counts.',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop',
    buttonText: 'Donate Now',
    buttonLink: '/register',
    isActive: true
  },
  {
    id: '2',
    title: '4260+ Lives Saved Since 2019',
    description: 'Through the dedication of our volunteers and donors, EBS has successfully helped save thousands of lives.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=400&fit=crop',
    buttonText: 'Learn More',
    buttonLink: '/about',
    isActive: true
  }
];

export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'EBS Welcomes Voluntary Blood Donors',
    content: 'Emergency Blood Service and Ray of Life, an NGO dedicated to deliver emergency blood supply to needy patients, through which a total of 4260 people donated blood to save critical patients. A group of philanthropic, selfless and dedicated people founded the NGO in 2019. With time, the blood service agency has gained the government accreditation and mass popularity in delivering blood during an emergency. Presently, EBS has altogether 4125 members- 3200 in Tripura, 100 in Assam, 25 in West Bengal, and 800 in Bangladesh. EBS has been engaged in encouraging people to voluntarily donate blood.',
    publishDate: '2024-10-31',
    author: 'Times News Charilam',
    imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=200&fit=crop'
  },
  {
    id: '2',
    title: 'Blood Donation Camp Success',
    content: 'Our recent blood donation camp at City Hall was a tremendous success with over 150 donors participating. We collected 200+ units of blood that will help save numerous lives.',
    publishDate: '2024-11-20',
    author: 'EBS Team',
    imageUrl: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=200&fit=crop'
  }
];

export const mockUrgentAlerts: UrgentAlert[] = [
  {
    id: '1',
    bloodGroup: 'O-',
    urgency: 'critical',
    patientName: 'Emergency Patient',
    hospitalName: 'Agartala Government Medical College',
    contactNumber: '+91-9876543230',
    location: 'Agartala, Tripura',
    description: 'Urgent requirement for O- blood for accident victim. Patient needs immediate blood transfusion.',
    createdDate: '2024-12-01',
    unitsNeeded: 3
  },
  {
    id: '2',
    bloodGroup: 'AB+',
    urgency: 'urgent',
    patientName: 'Critical Patient',
    hospitalName: 'Tripura Medical College',
    contactNumber: '+91-9876543231',
    location: 'Hapania, Agartala',
    description: 'AB+ blood needed for surgery patient. Please contact immediately if available.',
    createdDate: '2024-12-02',
    unitsNeeded: 2
  }
];

// Mock admin credentials
export const mockAdminCredentials = {
  username: 'admin',
  password: 'password'
};