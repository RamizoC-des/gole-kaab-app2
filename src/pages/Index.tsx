import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, Users, Shield, Zap, Upload, MessageSquare, BarChart3, Languages } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '@/components/AuthForm';

export default function Index() {
  const [showAuth, setShowAuth] = useState(false);
  const [language, setLanguage] = useState('en');
  const navigate = useNavigate();

  const translations = {
    en: {
      title: "Community Connect",
      subtitle: "Secure, Inclusive, AI-Powered Community Engagement",
      description: "Empowering communities through technology, accessibility, and inclusive design",
      getStarted: "Get Started",
      learnMore: "Learn More",
      features: "Features",
      crossPlatform: "Cross-Platform",
      crossPlatformDesc: "Optimized for all devices with offline-first capabilities",
      inclusive: "Inclusive Design",
      inclusiveDesc: "Culturally relevant visuals and gender-sensitive design",
      aiPowered: "AI-Powered",
      aiPoweredDesc: "Smart insights, auto-summaries, and intelligent moderation",
      secure: "Secure & Compliant",
      secureDesc: "GDPR-compliant with two-factor authentication",
      dataUpload: "Data & Documents",
      dataUploadDesc: "Support for large files with secure cloud storage",
      community: "Community Focus",
      communityDesc: "Interactive discussions with moderation tools",
      analytics: "Analytics & Reports",
      analyticsDesc: "Comprehensive dashboards and export capabilities",
      multilingual: "Multilingual Support",
      multilingualDesc: "Full localization with auto-translate features"
    },
    so: {
      title: "Isku Xidhka Bulshada",
      subtitle: "Amniga, Ku-dhawaaqida, AI-ku-Xooggan Bulshada Ku-dhaqanka",
      description: "Xoojinta bulshada iyada oo la adeegsanayo tignoolajiyada, helitaanka, iyo naqshadaynta ku-dhawaaqida",
      getStarted: "Bilow",
      learnMore: "Wax Dheeraad ah Baro",
      features: "Sifooyinka",
      crossPlatform: "Dhammaan Aaladaha",
      crossPlatformDesc: "Loo hagaajiyay dhammaan aaladaha oo leh awood offline-first",
      inclusive: "Naqshadayn Ku-dhawaaqid",
      inclusiveDesc: "Muuqaallo dhaqan-ku-habboon iyo naqshadayn jinsiga-xasaasiya",
      aiPowered: "AI-ku Xooggan",
      aiPoweredDesc: "Aragti caqli-gal, soo-koobid toos ah, iyo maamul caqli-gal",
      secure: "Amni & Waafaqsan",
      secureDesc: "GDPR-waafaqsan oo leh xaqiijinta laba-tallaabo",
      dataUpload: "Xog & Dukumentiyada",
      dataUploadDesc: "Taageero faylasha waaweyn oo leh kaydka daruuraha amniga",
      community: "Diiradda Bulshada",
      communityDesc: "Wadahadallo is-dhex-gal ah oo leh qalab maamul",
      analytics: "Falanqayn & Warbixinno",
      analyticsDesc: "Dashboard-yo dhamaystiran iyo awood soo-saaris",
      multilingual: "Taageero Luuqadaha Badan",
      multilingualDesc: "Maxalliga buuxa oo leh sifooyinka turjumaada tooska ah"
    }
  };

  const t = translations[language as keyof typeof translations];

  const features = [
    { icon: Globe, title: t.crossPlatform, description: t.crossPlatformDesc },
    { icon: Users, title: t.inclusive, description: t.inclusiveDesc },
    { icon: Zap, title: t.aiPowered, description: t.aiPoweredDesc },
    { icon: Shield, title: t.secure, description: t.secureDesc },
    { icon: Upload, title: t.dataUpload, description: t.dataUploadDesc },
    { icon: MessageSquare, title: t.community, description: t.communityDesc },
    { icon: BarChart3, title: t.analytics, description: t.analyticsDesc },
    { icon: Languages, title: t.multilingual, description: t.multilingualDesc }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">{t.title}</span>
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
            <Button onClick={() => setShowAuth(true)}>
              {t.getStarted}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <Badge variant="secondary" className="px-4 py-2 text-sm">
            🌍 {t.inclusive} Experience the best{t.secure}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="px-8 py-6 text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              onClick={() => setShowAuth(true)}
            >
              {t.getStarted}
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6 text-lg">
              {t.learnMore}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.features}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools designed for inclusive community engagement
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Connect Your Community?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of communities already using our platform to engage, collaborate, and grow together.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="px-8 py-6 text-lg"
            onClick={() => setShowAuth(true)}
          >
            Start Building Today
          </Button>
        </div>
      </section>

      {/* Auth Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <AuthForm onClose={() => setShowAuth(false)} onSuccess={() => {
              setShowAuth(false);
              navigate('/dashboard');
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
