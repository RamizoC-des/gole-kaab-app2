import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  MessageSquare, 
  Upload, 
  BarChart3, 
  Settings, 
  Bell,
  TrendingUp,
  FileText,
  Heart,
  Globe,
  Languages,
  LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface User {
  name: string;
  email: string;
  type: string;
  id: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState('en');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const translations = {
    en: {
      dashboard: "Community Dashboard",
      welcome: "Welcome back",
      overview: "Overview",
      activity: "Recent Activity",
      analytics: "Analytics",
      settings: "Settings",
      communityGrowth: "Community Growth",
      activeMembers: "Active Members",
      totalPosts: "Total Posts",
      engagementRate: "Engagement Rate",
      recentUploads: "Recent Uploads",
      discussions: "Active Discussions",
      viewAll: "View All",
      upload: "Upload Content",
      community: "Community",
      profile: "Profile",
      logout: "Logout"
    },
    so: {
      dashboard: "Dashboard-ka Bulshada",
      welcome: "Ku soo dhawoow",
      overview: "Dulmar Guud",
      activity: "Hawlaha Dhawaan",
      analytics: "Falanqayn",
      settings: "Dejinta",
      communityGrowth: "Kobaca Bulshada",
      activeMembers: "Xubnaha Firfircoon",
      totalPosts: "Wadarta Qoraalada",
      engagementRate: "Heerka Ku-dhaqanka",
      recentUploads: "Rarista Dhawaan",
      discussions: "Wadahadallada Firfircoon",
      viewAll: "Dhammaantood Arag",
      upload: "Rar Waxyaabo",
      community: "Bulshada",
      profile: "Astaanta",
      logout: "Ka Bax"
    }
  };

  const t = translations[language as keyof typeof translations];

  if (!user) return null;

  const getUserTypeColor = (type: string) => {
    switch (type) {
      case 'youth': return 'bg-blue-500';
      case 'women': return 'bg-pink-500';
      case 'pwd': return 'bg-purple-500';
      default: return 'bg-green-500';
    }
  };

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'youth': return 'Youth';
      case 'women': return 'Women';
      case 'pwd': return 'PWD';
      default: return 'General';
    }
  };

  const stats = [
    { title: t.communityGrowth, value: '2,847', change: '+12%', icon: TrendingUp, color: 'text-green-600' },
    { title: t.activeMembers, value: '1,234', change: '+8%', icon: Users, color: 'text-blue-600' },
    { title: t.totalPosts, value: '5,678', change: '+15%', icon: FileText, color: 'text-purple-600' },
    { title: t.engagementRate, value: '87%', change: '+3%', icon: Heart, color: 'text-pink-600' }
  ];

  const recentActivity = [
    { type: 'upload', user: 'Sarah Ahmed', action: 'uploaded a community report', time: '2 hours ago' },
    { type: 'comment', user: 'Mohamed Ali', action: 'commented on youth program discussion', time: '4 hours ago' },
    { type: 'post', user: 'Fatima Hassan', action: 'created a new discussion about accessibility', time: '6 hours ago' },
    { type: 'join', user: 'Ahmed Omar', action: 'joined the community', time: '1 day ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{t.dashboard}</h1>
              </div>
              <Badge className={`${getUserTypeColor(user.type)} text-white`}>
                {getUserTypeLabel(user.type)}
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === 'en' ? 'so' : 'en')}
                className="flex items-center space-x-1"
              >
                <Languages className="w-4 h-4" />
                <span>{language === 'en' ? 'SO' : 'EN'}</span>
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate('/profile')}>
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {t.welcome}, {user.name}! 👋
          </h2>
          <p className="text-gray-600">Here's what's happening in your community today.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Button 
            className="h-20 flex flex-col items-center justify-center space-y-2"
            onClick={() => navigate('/upload')}
          >
            <Upload className="w-6 h-6" />
            <span>{t.upload}</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2"
            onClick={() => navigate('/community')}
          >
            <MessageSquare className="w-6 h-6" />
            <span>{t.community}</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2"
            onClick={() => navigate('/profile')}
          >
            <Users className="w-6 h-6" />
            <span>{t.profile}</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2"
          >
            <BarChart3 className="w-6 h-6" />
            <span>{t.analytics}</span>
          </Button>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">{t.overview}</TabsTrigger>
            <TabsTrigger value="activity">{t.activity}</TabsTrigger>
            <TabsTrigger value="analytics">{t.analytics}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <p className="text-xs text-green-600 font-medium">
                      {stat.change} from last month
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {t.recentUploads}
                    <Button variant="outline" size="sm">{t.viewAll}</Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Community Report {item}</p>
                        <p className="text-sm text-gray-500">Uploaded 2 hours ago</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {t.discussions}
                    <Button variant="outline" size="sm">{t.viewAll}</Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Discussion Topic {item}</p>
                        <p className="text-sm text-gray-500">12 replies • 3 hours ago</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t.activity}</CardTitle>
                <CardDescription>Recent community activities and updates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Community Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Youth Members</span>
                        <span>45%</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Women Members</span>
                        <span>35%</span>
                      </div>
                      <Progress value={35} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>PWD Members</span>
                        <span>20%</span>
                      </div>
                      <Progress value={20} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Engagement Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Daily Active Users</span>
                      <span className="font-bold">1,234</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Posts This Week</span>
                      <span className="font-bold">456</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Comments This Week</span>
                      <span className="font-bold">789</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Files Uploaded</span>
                      <span className="font-bold">123</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}