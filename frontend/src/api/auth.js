import { AuthSession } from '../types';
import { mockAdminCredentials } from '../data/mockData';

// TODO: Replace with real authentication API calls
class AuthAPI {
  async login(username: string, password: string): Promise<AuthSession> {
    // Mock validation
    if (username === mockAdminCredentials.username && password === mockAdminCredentials.password) {
      const mockSession: AuthSession = {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: '1',
          username: 'admin',
          role: 'admin',
          name: 'Admin User'
        },
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      };
      
      // Store in sessionStorage
      sessionStorage.setItem('authSession', JSON.stringify(mockSession));
      
      return Promise.resolve(mockSession);
    } else {
      return Promise.reject(new Error('Invalid credentials'));
    }
  }

  async logout(): Promise<void> {
    sessionStorage.removeItem('authSession');
    return Promise.resolve();
  }

  async getCurrentSession(): Promise<AuthSession | null> {
    const sessionData = sessionStorage.getItem('authSession');
    if (sessionData) {
      const session = JSON.parse(sessionData) as AuthSession;
      // Check if session is expired
      if (new Date(session.expiresAt) > new Date()) {
        return Promise.resolve(session);
      } else {
        sessionStorage.removeItem('authSession');
      }
    }
    return Promise.resolve(null);
  }

  async validateToken(token: string): Promise<boolean> {
    const sessionData = sessionStorage.getItem('authSession');
    if (sessionData) {
      const session = JSON.parse(sessionData) as AuthSession;
      return Promise.resolve(session.token === token && new Date(session.expiresAt) > new Date());
    }
    return Promise.resolve(false);
  }
}

export const authApi = new AuthAPI();