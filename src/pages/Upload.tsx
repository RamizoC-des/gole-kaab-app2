import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Upload as UploadIcon, 
  FileText, 
  Image, 
  Video, 
  Music, 
  ArrowLeft,
  X,
  Check,
  Languages,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '@/components/FileUpload';

interface User {
  name: string;
  email: string;
  type: string;
  id: string;
}

interface UploadedFile {
  id: number;
  name: string;
  size: number;
  type: string;
  status: string;
  progress: number;
}

export default function Upload() {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState('en');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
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
      upload: "Upload Content",
      dragDrop: "Drag and drop files here, or click to browse",
      supportedFormats: "Supported formats: PDF, DOC, DOCX, JPG, PNG, MP4, MP3, and more",
      title: "Content Title",
      description: "Description",
      category: "Category",
      tags: "Tags",
      privacy: "Privacy Settings",
      public: "Public",
      private: "Private",
      community: "Community Only",
      uploadFiles: "Upload Files",
      processing: "Processing files...",
      aiSummary: "AI Summary",
      generateSummary: "Generate AI Summary",
      uploadSuccess: "Upload Successful!",
      viewDashboard: "View Dashboard",
      reports: "Reports",
      media: "Media",
      documents: "Documents",
      surveys: "Surveys",
      other: "Other"
    },
    so: {
      upload: "Rar Waxyaabo",
      dragDrop: "Jiid oo dhig faylasha halkan, ama riix si aad u baadho",
      supportedFormats: "Noocyada la taageero: PDF, DOC, DOCX, JPG, PNG, MP4, MP3, iyo kuwo kale",
      title: "Cinwaanka Waxyaalaha",
      description: "Sharaxaad",
      category: "Qaybta",
      tags: "Calaamadaha",
      privacy: "Dejinta Sirta",
      public: "Dadweyne",
      private: "Sir",
      community: "Bulshada Kaliya",
      uploadFiles: "Rar Faylasha",
      processing: "Habaynta faylasha...",
      aiSummary: "Soo-koobida AI",
      generateSummary: "Samee Soo-koob AI",
      uploadSuccess: "Rarista Waa Guulaystay!",
      viewDashboard: "Arag Dashboard-ka",
      reports: "Warbixinno",
      media: "Warbaahinta",
      documents: "Dukumentiyada",
      surveys: "Sahaminta",
      other: "Kuwo Kale"
    }
  };

  const t = translations[language as keyof typeof translations];

  if (!user) return null;

  const handleFileUpload = (files: File[]) => {
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading',
      progress: 0
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach(file => {
      const interval = setInterval(() => {
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === file.id 
              ? { ...f, progress: Math.min(f.progress + 10, 100) }
              : f
          )
        );
      }, 200);

      setTimeout(() => {
        clearInterval(interval);
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === file.id 
              ? { ...f, status: 'completed', progress: 100 }
              : f
          )
        );
      }, 2000);
    });
  };

  const generateAISummary = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return Image;
    if (type.startsWith('video/')) return Video;
    if (type.startsWith('audio/')) return Music;
    return FileText;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
              <h1 className="text-2xl font-bold text-gray-900">{t.upload}</h1>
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
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <UploadIcon className="w-5 h-5" />
                  <span>{t.upload}</span>
                </CardTitle>
                <CardDescription>
                  Share documents, media, and reports with your community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FileUpload onFileUpload={handleFileUpload} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">{t.title}</Label>
                    <Input id="title" placeholder="Enter content title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">{t.category}</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="reports">{t.reports}</SelectItem>
                        <SelectItem value="media">{t.media}</SelectItem>
                        <SelectItem value="documents">{t.documents}</SelectItem>
                        <SelectItem value="surveys">{t.surveys}</SelectItem>
                        <SelectItem value="other">{t.other}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t.description}</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe your content..."
                    rows={4}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button className="flex-1" disabled={uploadedFiles.length === 0}>
                    <UploadIcon className="w-4 h-4 mr-2" />
                    {t.uploadFiles}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={generateAISummary}
                    disabled={isProcessing || uploadedFiles.length === 0}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    {isProcessing ? t.processing : t.generateSummary}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {uploadedFiles.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    <span>{t.aiSummary}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isProcessing ? (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm">{t.processing}</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                  ) : (
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-gray-700">
                        📊 <strong>Auto-generated Summary:</strong> The uploaded content contains community engagement data with key insights about youth participation (45%), women's involvement (35%), and accessibility improvements needed.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge variant="secondary">Youth Engagement</Badge>
                        <Badge variant="secondary">Digital Inclusion</Badge>
                        <Badge variant="secondary">Accessibility</Badge>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Uploaded Files</CardTitle>
                <CardDescription>
                  {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} ready
                </CardDescription>
              </CardHeader>
              <CardContent>
                {uploadedFiles.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <UploadIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">No files uploaded yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {uploadedFiles.map((file) => {
                      const FileIcon = getFileIcon(file.type);
                      return (
                        <div key={file.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                            <FileIcon className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(file.size)}
                            </p>
                            {file.status === 'uploading' && (
                              <Progress value={file.progress} className="h-1 mt-1" />
                            )}
                          </div>
                          <div className="flex-shrink-0">
                            {file.status === 'completed' ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}