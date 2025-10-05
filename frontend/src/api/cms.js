import { Slide, NewsItem, UrgentAlert, Camp } from '../types';
import { mockSlides, mockNews, mockUrgentAlerts, mockCamps } from '../data/mockData';

// TODO: Replace with real CMS API calls to Spring Boot backend
class CMSAPI {
  // Slides management
  async getSlides(): Promise<Slide[]> {
    const stored = localStorage.getItem('cms_slides');
    return Promise.resolve(stored ? JSON.parse(stored) : mockSlides);
  }

  async saveSlides(slides: Slide[]): Promise<void> {
    localStorage.setItem('cms_slides', JSON.stringify(slides));
    return Promise.resolve();
  }

  // News management
  async getNews(): Promise<NewsItem[]> {
    const stored = localStorage.getItem('cms_news');
    return Promise.resolve(stored ? JSON.parse(stored) : mockNews);
  }

  async saveNews(news: NewsItem[]): Promise<void> {
    localStorage.setItem('cms_news', JSON.stringify(news));
    return Promise.resolve();
  }

  async createNewsItem(newsData: Omit<NewsItem, 'id' | 'publishDate'>): Promise<NewsItem> {
    const news = await this.getNews();
    const newItem: NewsItem = {
      ...newsData,
      id: Date.now().toString(),
      publishDate: new Date().toISOString().split('T')[0]
    };
    news.unshift(newItem);
    await this.saveNews(news);
    return Promise.resolve(newItem);
  }

  // Urgent alerts management
  async getUrgentAlerts(): Promise<UrgentAlert[]> {
    const stored = localStorage.getItem('cms_urgent_alerts');
    return Promise.resolve(stored ? JSON.parse(stored) : mockUrgentAlerts);
  }

  async saveUrgentAlerts(alerts: UrgentAlert[]): Promise<void> {
    localStorage.setItem('cms_urgent_alerts', JSON.stringify(alerts));
    return Promise.resolve();
  }

  async createUrgentAlert(alertData: Omit<UrgentAlert, 'id' | 'createdDate'>): Promise<UrgentAlert> {
    const alerts = await this.getUrgentAlerts();
    const newAlert: UrgentAlert = {
      ...alertData,
      id: Date.now().toString(),
      createdDate: new Date().toISOString().split('T')[0]
    };
    alerts.unshift(newAlert);
    await this.saveUrgentAlerts(alerts);
    return Promise.resolve(newAlert);
  }

  // Camps management
  async getCamps(): Promise<Camp[]> {
    const stored = localStorage.getItem('cms_camps');
    return Promise.resolve(stored ? JSON.parse(stored) : mockCamps);
  }

  async saveCamps(camps: Camp[]): Promise<void> {
    localStorage.setItem('cms_camps', JSON.stringify(camps));
    return Promise.resolve();
  }

  async createCamp(campData: Omit<Camp, 'id' | 'registeredDonors'>): Promise<Camp> {
    const camps = await this.getCamps();
    const newCamp: Camp = {
      ...campData,
      id: Date.now().toString(),
      registeredDonors: []
    };
    camps.push(newCamp);
    await this.saveCamps(camps);
    return Promise.resolve(newCamp);
  }
}

export const cmsApi = new CMSAPI();