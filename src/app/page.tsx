'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Menu, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Code, 
  Smartphone, 
  Cloud, 
  Shield, 
  Users, 
  Lightbulb,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web Portal Development",
      description: "Pengembangan portal web yang responsif dan modern dengan teknologi terkini"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Digital Platform",
      description: "Platform digital khusus yang disesuaikan dengan kebutuhan bisnis Anda"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Solutions",
      description: "Solusi mobile yang inovatif untuk meningkatkan jangkauan digital Anda"
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Services",
      description: "Layanan cloud computing yang aman dan scalable untuk bisnis Anda"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Digital Security",
      description: "Keamanan digital terpadu untuk melindungi aset digital perusahaan"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Digital Consulting",
      description: "Konsultasi strategi digital untuk transformasi bisnis Anda"
    }
  ];

  const features = [
    "Non-profit focused solutions",
    "Open source technologies",
    "Community-driven development",
    "Educational platform support",
    "Digital accessibility",
    "Sustainable technology"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src="https://z-cdn-media.chatglm.cn/files/e8a57e14-b3d2-4025-abe5-da92f996b737.png?auth_key=1864666276-1b9ee37a3a134e849eb83a3df15ee6cd-0-4163db1318a5237f4f84fc237b1efa8c"
                alt="PT DIGITALK CREATIVE Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:text-purple-400 transition-colors">Beranda</a>
              <a href="#about" className="hover:text-purple-400 transition-colors">Tentang</a>
              <a href="#services" className="hover:text-purple-400 transition-colors">Layanan</a>
              <a href="#contact" className="hover:text-purple-400 transition-colors">Kontak</a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
              <div className="flex flex-col space-y-4 mt-4">
                <a href="#home" className="hover:text-purple-400 transition-colors">Beranda</a>
                <a href="#about" className="hover:text-purple-400 transition-colors">Tentang</a>
                <a href="#services" className="hover:text-purple-400 transition-colors">Layanan</a>
                <a href="#contact" className="hover:text-purple-400 transition-colors">Kontak</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Logo Background */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://z-cdn-media.chatglm.cn/files/7d76bcb7-1a9b-41f8-9a3c-a2b588467163.png?auth_key=1864666260-bad3a50b8057401f82c678e7c3eafc9d-0-bf50e2261700e1cb5f8ed55cc5dd148d"
            alt="DigitalK Creative Logo Background"
            className="w-full h-full object-contain"
          />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 to-blue-900/30"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Logo Display */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img 
                  src="https://z-cdn-media.chatglm.cn/files/e8a57e14-b3d2-4025-abe5-da92f996b737.png?auth_key=1864666276-1b9ee37a3a134e849eb83a3df15ee6cd-0-4163db1318a5237f4f84fc237b1efa8c"
                  alt="PT DIGITALK CREATIVE Logo"
                  className="h-24 w-auto md:h-32 object-contain drop-shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full blur-3xl scale-150"></div>
              </div>
            </div>
            
            <Badge className="mb-6 bg-purple-600/20 text-purple-300 border-purple-600/30">
              Portal Web & Platform Digital Non-Komersial
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              PT DIGITALK CREATIVE
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Membangun portal web dan platform digital inovatif tanpa tujuan komersial untuk mendukung transformasi digital masyarakat
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                Mulai Proyek Anda
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600/10">
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Tentang Kami
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                PT DIGITALK CREATIVE adalah perusahaan yang berdedikasi untuk mengembangkan portal web dan platform digital non-komersial
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Visi Kami</h3>
                      <p className="text-gray-300">
                        Menjadi leader dalam pengembangan solusi digital non-komersial yang memberikan dampak positif bagi masyarakat
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Misi Kami</h3>
                      <p className="text-gray-300">
                        Mengembangkan platform digital yang inovatif, mudah diakses, dan bermanfaat untuk mendukung pertumbuhan digital Indonesia
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-xl border border-purple-800/30">
                  <h4 className="text-lg font-semibold mb-4">Nilai-Nilai Kami</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Informasi Perusahaan</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-purple-400 mt-1" />
                        <div>
                          <p className="font-medium">Alamat</p>
                          <p className="text-gray-300 text-sm">
                            Gedung EduCenter Lt.2A Unit VO-24088<br />
                            Jl. Sekolah Foresta.8 BSD City<br />
                            Lengkong Kulon, Pagedangan<br />
                            Tangerang Regency, Banten 15331
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Phone className="w-5 h-5 text-purple-400 mt-1" />
                        <div>
                          <p className="font-medium">Telepon</p>
                          <p className="text-gray-300 text-sm">+6282382466325</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Mail className="w-5 h-5 text-purple-400 mt-1" />
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-gray-300 text-sm">service@digitalkcreative.id</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Layanan Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Solusi digital komprehensif untuk mendukung kebutuhan portal web dan platform digital Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-purple-400">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-300">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Hubungi Kami
              </h2>
              <p className="text-xl text-gray-300">
                Mari diskusikan bagaimana kami dapat membantu proyek digital Anda
              </p>
            </div>

            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-gray-300">Nama Lengkap</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-gray-300">Subjek</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400"
                      placeholder="Subjek pesan Anda"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-gray-300">Pesan</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400 min-h-[120px]"
                      placeholder="Ceritakan lebih lanjut tentang proyek Anda..."
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                  >
                    Kirim Pesan
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="https://z-cdn-media.chatglm.cn/files/e8a57e14-b3d2-4025-abe5-da92f996b737.png?auth_key=1864666276-1b9ee37a3a134e849eb83a3df15ee6cd-0-4163db1318a5237f4f84fc237b1efa8c"
                  alt="PT DIGITALK CREATIVE Logo"
                  className="h-10 w-auto object-contain"
                />
                <span className="text-xl font-bold">DIGITALK</span>
              </div>
              <p className="text-gray-400 text-sm">
                Portal Web & Platform Digital Non-Komersial
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Web Portal Development</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Digital Platform</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Mobile Solutions</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Cloud Services</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#about" className="hover:text-purple-400 transition-colors">Tentang Kami</a></li>
                <li><a href="#services" className="hover:text-purple-400 transition-colors">Layanan</a></li>
                <li><a href="#contact" className="hover:text-purple-400 transition-colors">Kontak</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>service@digitalkcreative.id</p>
                <p>+6282382466325</p>
                <p>Tangerang, Banten 15331</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>&copy; 2024 PT DIGITALK CREATIVE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}