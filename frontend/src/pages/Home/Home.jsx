import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { cmsApi } from '../../api/cms';
import { Calendar, MapPin, Phone, AlertTriangle, ArrowRight } from 'lucide-react';

const Home = () => {
  const [slides, setSlides] = useState([]);
  const [news, setNews] = useState([]);
  const [urgentAlerts, setUrgentAlerts] = useState([]);
  const [camps, setCamps] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  useEffect(() => {
    if (slides.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [slides.length]);

  const loadContent = async () => {
    try {
      const [slidesData, newsData, alertsData, campsData] = await Promise.all([
        cmsApi.getSlides(),
        cmsApi.getNews(),
        cmsApi.getUrgentAlerts(),
        cmsApi.getCamps()
      ]);
      
      setSlides(slidesData.filter(s => s.isActive));
      setNews(newsData.slice(0, 3));
      setUrgentAlerts(alertsData.slice(0, 2));
      setCamps(campsData.filter(c => c.status === 'upcoming').slice(0, 2));
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Slider */}
      {slides.length > 0 && (
        <section className="relative h-96 md:h-[500px] overflow-hidden bg-gray-900">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.imageUrl})` }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-50" />
              </div>
              <div className="relative h-full flex items-center justify-center text-center px-4">
                <div className="max-w-4xl mx-auto text-white">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                  <p className="text-xl md:text-2xl mb-8 opacity-90">{slide.description}</p>
                  {slide.buttonText && (
                    <Link to={slide.buttonLink || '/register'}>
                      <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                        {slide.buttonText}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {slides.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Urgent Alerts */}
      {urgentAlerts.length > 0 && (
        <section className="py-8 bg-red-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-6">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-bold text-red-800">Urgent Blood Requirements</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {urgentAlerts.map((alert) => (
                <Card key={alert.id} className="border-red-200 bg-white">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg text-red-800">
                        {alert.bloodGroup} Blood Needed
                      </CardTitle>
                      <Badge className={getUrgencyColor(alert.urgency)}>
                        {alert.urgency.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-2">{alert.description}</p>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{alert.hospitalName}, {alert.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-1" />
                        <span>{alert.contactNumber}</span>
                      </div>
                      <p className="font-medium text-red-700">
                        Units needed: {alert.unitsNeeded}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* News Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
                <Link to="/news" className="text-red-600 hover:text-red-700 font-medium">
                  View All →
                </Link>
              </div>
              <div className="space-y-6">
                {news.map((item) => (
                  <Card key={item.id} className="hover:shadow-lg transition-shadow">
                    <div className="md:flex">
                      {item.imageUrl && (
                        <div className="md:w-1/3">
                          <img 
                            src={item.imageUrl} 
                            alt={item.title}
                            className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                          />
                        </div>
                      )}
                      <div className="flex-1 p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-500">{item.publishDate}</span>
                          <span className="text-sm text-gray-600">{item.author}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                        <p className="text-gray-700 line-clamp-3">{item.content}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Upcoming Camps Sidebar */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Camps</h2>
              <div className="space-y-4">
                {camps.map((camp) => (
                  <Card key={camp.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{camp.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{camp.date}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{camp.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-2" />
                          <span>{camp.contactNumber}</span>
                        </div>
                      </div>
                      <Link to={`/camps/${camp.id}`}>
                        <Button className="w-full mt-4" size="sm">
                          Learn More
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* CTA Section */}
              <Card className="mt-8 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-red-800 mb-3">
                    Become a Life Saver
                  </h3>
                  <p className="text-red-700 mb-4">
                    Join our community of heroes and help save lives through blood donation.
                  </p>
                  <Link to="/register">
                    <Button className="bg-red-600 hover:bg-red-700 w-full">
                      Register as Donor
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;