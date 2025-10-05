import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { donorApi } from '../../api/donors';
import { cmsApi } from '../../api/cms';
import { 
  Users, 
  Calendar, 
  AlertCircle, 
  FileText, 
  Settings,
  Heart,
  TrendingUp,
  UserPlus,
  Send
} from 'lucide-react';

const AdminDashboard = () => {
  const location = useLocation();
  const [stats, setStats] = useState({
    totalDonors: 0,
    availableDonors: 0,
    upcomingCamps: 0,
    urgentAlerts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [donors, camps, alerts] = await Promise.all([
        donorApi.getAllDonors(),
        cmsApi.getCamps(),
        cmsApi.getUrgentAlerts()
      ]);
      
      setStats({
        totalDonors: donors.length,
        availableDonors: donors.filter(d => d.isAvailable).length,
        upcomingCamps: camps.filter(c => c.status === 'upcoming').length,
        urgentAlerts: alerts.length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: TrendingUp },
    { name: 'Donors', href: '/admin/donors', icon: Users },
    { name: 'Camps', href: '/admin/camps', icon: Calendar },
    { name: 'Urgent Alerts', href: '/admin/alerts', icon: AlertCircle },
    { name: 'CMS', href: '/admin/cms', icon: FileText },
    { name: 'Settings', href: '/admin/settings', icon: Settings }
  ];

  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-red-600" />
              <span className="font-bold text-xl">EBS Admin</span>
            </div>
          </div>
          
          <nav className="mt-6">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-red-50 text-red-700 border-r-2 border-red-600'
                      : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <Routes>
            <Route 
              path="/" 
              element={
                <div>
                  {/* Header */}
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
                    <p className="text-gray-600 mt-1">
                      Monitor your blood donation service activities
                    </p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                      title="Total Donors"
                      value={stats.totalDonors}
                      icon={Users}
                      color="text-blue-600"
                      description="Registered donors"
                    />
                    <StatCard
                      title="Available Donors"
                      value={stats.availableDonors}
                      icon={UserPlus}
                      color="text-green-600"
                      description="Ready to donate"
                    />
                    <StatCard
                      title="Upcoming Camps"
                      value={stats.upcomingCamps}
                      icon={Calendar}
                      color="text-orange-600"
                      description="Scheduled events"
                    />
                    <StatCard
                      title="Urgent Alerts"
                      value={stats.urgentAlerts}
                      icon={AlertCircle}
                      color="text-red-600"
                      description="Active requests"
                    />
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                        <CardDescription>
                          Common administrative tasks
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Link to="/admin/donors">
                          <Button className="w-full justify-start" variant="outline">
                            <Users className="h-4 w-4 mr-2" />
                            Manage Donors
                          </Button>
                        </Link>
                        <Link to="/admin/camps">
                          <Button className="w-full justify-start" variant="outline">
                            <Calendar className="h-4 w-4 mr-2" />
                            Schedule Camp
                          </Button>
                        </Link>
                        <Link to="/admin/alerts">
                          <Button className="w-full justify-start" variant="outline">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            Create Alert
                          </Button>
                        </Link>
                        <Button className="w-full justify-start" variant="outline">
                          <Send className="h-4 w-4 mr-2" />
                          Send Invitations
                        </Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>System Status</CardTitle>
                        <CardDescription>
                          Current system information
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Database</span>
                          <Badge className="bg-green-100 text-green-800">Connected</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">API Status</span>
                          <Badge className="bg-green-100 text-green-800">Operational</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Last Backup</span>
                          <Badge className="bg-blue-100 text-blue-800">2 hours ago</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Active Sessions</span>
                          <Badge className="bg-gray-100 text-gray-800">1</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              } 
            />
            <Route path="/donors" element={<div className="p-8 text-center text-gray-500">Donor Management - Coming Soon</div>} />
            <Route path="/camps" element={<div className="p-8 text-center text-gray-500">Camp Management - Coming Soon</div>} />
            <Route path="/alerts" element={<div className="p-8 text-center text-gray-500">Alert Management - Coming Soon</div>} />
            <Route path="/cms" element={<div className="p-8 text-center text-gray-500">CMS Editor - Coming Soon</div>} />
            <Route path="/settings" element={<div className="p-8 text-center text-gray-500">Settings - Coming Soon</div>} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;