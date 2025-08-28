import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Settings, 
  Shield, 
  Bell, 
  Globe, 
  ArrowLeft,
  Camera,
  Languages,
  Accessibility,
  Heart,
  Users
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserProfile {
  name: string;
  email: string;
  type: string;
  id: string;
  bio?: string;
  location?: string;
}

export default function Profile() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [language, setLanguage] = useState('en');
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const translations = {
    en: {
      profile: "Profile",
      personalInfo: "Personal Information",
      preferences: "Preferences",
      security: "Security",
      accessibility: "Accessibility",
      editProfile: "Edit Profile",
      saveChanges: "Save Changes",
      cancel: "Cancel",
      fullName: "Full Name",
      email: "Email Address",
      bio: "Bio",
      language: "Language",
      emailNotifications: "Email Notifications",
      twoFactor: "Two-Factor Authentication",
      changePassword: "Change Password",
      highContrast: "High Contrast Mode",
      largeText: "Large Text"
    },
    so: {
      profile: "Astaanta",
      personalInfo: "Macluumaadka Shakhsiga",
      preferences: "Dookhyada",
      security: "Amniga",
      accessibility: "Helitaanka",
      editProfile: "Wax ka beddel Astaanta",
      saveChanges: "Kaydi Isbeddelka",
      cancel: "Jooji",
      fullName: "Magaca Buuxa",
      email: "Cinwaanka Emailka",
      bio: "Nolol-sheegga",
      language: "Luuqadda",
      emailNotifications: "Ogeysiisyada Email",
      twoFactor: "Xaqiijinta Laba-tallaabo",
      changePassword: "Beddel Furaha Sirta",
      highContrast: "Habka Muuqaal-sare",
      largeText: "Qoraal Weyn"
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
      case 'pwd': return 'Persons with Disabilities';
      default: return 'General Community';
    }
  };

  const getUserTypeIcon = (type: string) => {
    switch (type) {
      case 'youth': return Users;
      case 'women': return Heart;
      case 'pwd': return Accessibility;
      default: return Users;
    }
  };

  const handleSaveProfile = () => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      setIsEditing(false);
    }
  };

  const TypeIcon = getUserTypeIcon(user.type);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => navigate('/dashboard')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">{t.profile}</h1>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'so' : 'en')}
              className="flex items-center space-x-1"
            >
              <Languages className="w-4 h-4" />
              <span>{language === 'en' ? 'SO' : 'EN'}</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader className="text-center">
                <div className="relative mx-auto w-24 h-24 mb-4">
                  <div className="w-24 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                    <User className="w-12 h-12 text-white" />
                  </div>
                  <Button size="sm" className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0">
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <CardTitle className="text-xl">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
                <div className="flex justify-center mt-4">
                  <Badge className={`${getUserTypeColor(user.type)} text-white flex items-center space-x-1`}>
                    <TypeIcon className="w-3 h-3" />
                    <span>{getUserTypeLabel(user.type)}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Member since</p>
                    <p className="font-medium">January 2024</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-indigo-600">24</p>
                      <p className="text-xs text-gray-600">Posts</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-purple-600">156</p>
                      <p className="text-xs text-gray-600">Comments</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="accessibility">Access</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>{t.personalInfo}</CardTitle>
                        <CardDescription>Update your personal information</CardDescription>
                      </div>
                      <Button 
                        variant={isEditing ? "default" : "outline"}
                        onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                      >
                        {isEditing ? t.saveChanges : t.editProfile}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">{t.fullName}</Label>
                        <Input 
                          id="fullName" 
                          value={user.name} 
                          disabled={!isEditing}
                          onChange={(e) => setUser({...user, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{t.email}</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          value={user.email} 
                          disabled={!isEditing}
                          onChange={(e) => setUser({...user, email: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">{t.bio}</Label>
                      <Textarea 
                        id="bio" 
                        placeholder="Tell us about yourself..."
                        disabled={!isEditing}
                        value={user.bio || ''}
                        onChange={(e) => setUser({...user, bio: e.target.value})}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preferences">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.preferences}</CardTitle>
                    <CardDescription>Customize your experience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t.language}</Label>
                        <p className="text-sm text-gray-500">Choose your preferred language</p>
                      </div>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="so">Somali</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t.emailNotifications}</Label>
                        <p className="text-sm text-gray-500">Receive email updates</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.security}</CardTitle>
                    <CardDescription>Manage your account security</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t.twoFactor}</Label>
                        <p className="text-sm text-gray-500">Add extra security to your account</p>
                      </div>
                      <Switch />
                    </div>
                    <Button variant="outline">{t.changePassword}</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="accessibility">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.accessibility}</CardTitle>
                    <CardDescription>Accessibility and inclusive design options</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t.highContrast}</Label>
                        <p className="text-sm text-gray-500">Increase contrast for better visibility</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t.largeText}</Label>
                        <p className="text-sm text-gray-500">Increase text size</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}