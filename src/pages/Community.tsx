import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageSquare, 
  ArrowLeft,
  Send,
  Plus,
  Filter,
  Search,
  Languages,
  Flag,
  ThumbsUp,
  Reply,
  Share2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import UserCard from '@/components/UserCard';

interface User {
  name: string;
  email: string;
  type: string;
  id: string;
}

export default function Community() {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState('en');
  const [newPost, setNewPost] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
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
      community: "Community Hub",
      newPost: "Create New Post",
      whatsOnMind: "What's on your mind?",
      post: "Post",
      search: "Search discussions...",
      filter: "Filter",
      recent: "Recent",
      popular: "Popular",
      trending: "Trending",
      viewReplies: "View replies",
      members: "Members"
    },
    so: {
      community: "Xarunta Bulshada",
      newPost: "Samee Qoraal Cusub",
      whatsOnMind: "Maxaa ku jira maskaxdaada?",
      post: "Qor",
      search: "Raadi wadahadallada...",
      filter: "Shaandho",
      recent: "Kuwa Dhawaan",
      popular: "Kuwa Caanka ah",
      trending: "Kuwa Socda",
      viewReplies: "Arag jawaabaha",
      members: "Xubnaha"
    }
  };

  const t = translations[language as keyof typeof translations];

  if (!user) return null;

  const mockPosts = [
    {
      id: 1,
      author: "Sarah Ahmed",
      authorType: "women",
      content: "Just uploaded our latest community report on digital inclusion. The results show significant progress in youth engagement! 📊",
      timestamp: "2 hours ago",
      likes: 24,
      replies: 8,
      tags: ["digital-inclusion", "youth", "report"]
    },
    {
      id: 2,
      author: "Mohamed Ali",
      authorType: "youth",
      content: "Looking forward to the accessibility workshop next week. Great to see our community focusing on inclusive design! ♿",
      timestamp: "4 hours ago",
      likes: 18,
      replies: 12,
      tags: ["accessibility", "workshop", "inclusive-design"]
    }
  ];

  const mockMembers = [
    { name: "Sarah Ahmed", type: "women", posts: 24, joined: "Jan 2024" },
    { name: "Mohamed Ali", type: "youth", posts: 18, joined: "Feb 2024" },
    { name: "Fatima Hassan", type: "pwd", posts: 12, joined: "Mar 2024" },
    { name: "Ahmed Omar", type: "general", posts: 8, joined: "Mar 2024" }
  ];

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

  const handleCreatePost = () => {
    if (newPost.trim()) {
      setNewPost('');
    }
  };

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
              <h1 className="text-2xl font-bold text-gray-900">{t.community}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input 
                  placeholder={t.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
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
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>{t.newPost}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder={t.whatsOnMind}
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  rows={3}
                />
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Poll
                    </Button>
                    <Button variant="outline" size="sm">
                      📷 Media
                    </Button>
                  </div>
                  <Button onClick={handleCreatePost} disabled={!newPost.trim()}>
                    <Send className="w-4 h-4 mr-2" />
                    {t.post}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="recent" className="space-y-6">
              <div className="flex justify-between items-center">
                <TabsList>
                  <TabsTrigger value="recent">{t.recent}</TabsTrigger>
                  <TabsTrigger value="popular">{t.popular}</TabsTrigger>
                  <TabsTrigger value="trending">{t.trending}</TabsTrigger>
                </TabsList>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  {t.filter}
                </Button>
              </div>

              <TabsContent value="recent" className="space-y-6">
                {mockPosts.map((post) => (
                  <Card key={post.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarFallback className={`${getUserTypeColor(post.authorType)} text-white`}>
                              {post.author.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900">{post.author}</p>
                            <div className="flex items-center space-x-2">
                              <Badge className={`${getUserTypeColor(post.authorType)} text-white text-xs`}>
                                {getUserTypeLabel(post.authorType)}
                              </Badge>
                              <span className="text-sm text-gray-500">{post.timestamp}</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Flag className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700 leading-relaxed">{post.content}</p>
                      
                      {post.tags && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-4">
                          <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </Button>
                          <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                            <Reply className="w-4 h-4" />
                            <span>{post.replies}</span>
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button variant="outline" size="sm">
                          {t.viewReplies}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="popular" className="space-y-6">
                <Card>
                  <CardContent className="p-8 text-center">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-500">Popular discussions will appear here</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <Card>
                  <CardContent className="p-8 text-center">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-500">Trending topics will appear here</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Members</span>
                  <span className="font-bold">2,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Active Today</span>
                  <span className="font-bold">234</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Posts This Week</span>
                  <span className="font-bold">156</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t.members}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockMembers.map((member, index) => (
                  <UserCard key={index} user={member} />
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-600">
                <p>• Be respectful and inclusive</p>
                <p>• No harassment or discrimination</p>
                <p>• Keep discussions relevant</p>
                <p>• Report inappropriate content</p>
                <p>• Support accessibility needs</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}