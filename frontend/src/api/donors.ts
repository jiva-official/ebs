import { Donor } from '../types';
import { mockDonors } from '../data/mockData';

// TODO: Replace with real API calls to Spring Boot backend
class DonorAPI {
  private donors: Donor[] = [...mockDonors];

  async getAllDonors(): Promise<Donor[]> {
    return Promise.resolve([...this.donors]);
  }

  async getDonorById(id: string): Promise<Donor | null> {
    const donor = this.donors.find(d => d.id === id);
    return Promise.resolve(donor || null);
  }

  async createDonor(donorData: Omit<Donor, 'id' | 'registrationDate'>): Promise<Donor> {
    const newDonor: Donor = {
      ...donorData,
      id: Date.now().toString(),
      registrationDate: new Date().toISOString().split('T')[0]
    };
    this.donors.push(newDonor);
    return Promise.resolve(newDonor);
  }

  async updateDonor(id: string, updates: Partial<Donor>): Promise<Donor> {
    const index = this.donors.findIndex(d => d.id === id);
    if (index === -1) {
      return Promise.reject(new Error('Donor not found'));
    }
    this.donors[index] = { ...this.donors[index], ...updates };
    return Promise.resolve(this.donors[index]);
  }

  async deleteDonor(id: string): Promise<void> {
    const index = this.donors.findIndex(d => d.id === id);
    if (index === -1) {
      return Promise.reject(new Error('Donor not found'));
    }
    this.donors.splice(index, 1);
    return Promise.resolve();
  }

  async searchDonors(query: string): Promise<Donor[]> {
    const filtered = this.donors.filter(donor => 
      donor.name.toLowerCase().includes(query.toLowerCase()) ||
      donor.bloodGroup.toLowerCase().includes(query.toLowerCase()) ||
      donor.city.toLowerCase().includes(query.toLowerCase())
    );
    return Promise.resolve(filtered);
  }

  async getDonorsByBloodGroup(bloodGroup: string): Promise<Donor[]> {
    const filtered = this.donors.filter(donor => donor.bloodGroup === bloodGroup && donor.isAvailable);
    return Promise.resolve(filtered);
  }

  async sendInvite(donorIds: string[], campId: string): Promise<void> {
    // Mock sending invites to selected donors
    console.log(`Sending invites to donors: ${donorIds.join(', ')} for camp: ${campId}`);
    return Promise.resolve();
  }
}

export const donorApi = new DonorAPI();