import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X, Users, Heart, Accessibility } from 'lucide-react';

interface AuthFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AuthForm({ onClose, onSuccess }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      localStorage.setItem('user', JSON.stringify({
        name: 'Demo User',
        email: 'demo@example.com',
        type: userType,
        id: Date.now().toString()
      }));
      setIsLoading(false);
      onSuccess();
    }, 1000);
  };

  const userTypes = [
    { value: 'youth', label: 'Youth', icon: Users, color: 'bg-blue-500' },
    { value: 'women', label: 'Women', icon: Heart, color: 'bg-pink-500' },
    { value: 'pwd', label: 'Persons with Disabilities', icon: Accessibility, color: 'bg-purple-500' },
    { value: 'general', label: 'General Community', icon: Users, color: 'bg-green-500' }
  ];

  return (
    <Card className="w-full">
      <CardHeader className="relative">
        <Button
          variant="ghost"
          size="sm"
          className="absolute right-0 top-0"
          onClick={onClose}
        >
          <X className="w-4 h-4" />
        </Button>
        <CardTitle className="text-2xl text-center">Welcome to Community Connect</CardTitle>
        <CardDescription className="text-center">
          Join our inclusive community platform
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Enter your password" required />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </TabsContent>
          
          <TabsContent value="register">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter your full name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Create a password" required />
              </div>
              <div className="space-y-2">
                <Label>Community Type</Label>
                <Select onValueChange={setUserType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your community type" />
                  </SelectTrigger>
                  <SelectContent>
                    {userTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${type.color}`} />
                          <span>{type.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {userType && (
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    {userTypes.find(t => t.value === userType)?.icon && (
                      <div className={`w-6 h-6 rounded-full ${userTypes.find(t => t.value === userType)?.color} flex items-center justify-center`}>
                        {(() => {
                          const IconComponent = userTypes.find(t => t.value === userType)?.icon;
                          return IconComponent ? <IconComponent className="w-3 h-3 text-white" /> : null;
                        })()}
                      </div>
                    )}
                    <Badge variant="secondary">
                      {userTypes.find(t => t.value === userType)?.label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    You'll have access to specialized features and content tailored for your community.
                  </p>
                </div>
              )}
              <Button type="submit" className="w-full" disabled={isLoading || !userType}>
                {isLoading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}