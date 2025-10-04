import React, { useEffect, useRef } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Target, Palette, Globe, Share2, Star, MapPin, Mail, Phone, ChevronLeft, ChevronRight, ArrowRight, ExternalLink } from 'lucide-react';
import { mockData } from '../mock/data';
import { recentArticles } from '../mock/blogData';
import WhatsAppChat from '../components/WhatsAppChat';
import { Link } from 'react-router-dom';

const iconMap = {
  target: Target,
  palette: Palette,
  globe: Globe,
  'share-2': Share2
};

export const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = React.useState(0);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    whatsapp: '',
    message: ''
  });
  const observerRef = useRef();

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in', 'fade-in-0', 'slide-in-from-bottom-4');
            entry.target.style.animationDuration = '0.8s';
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % mockData.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + mockData.testimonials.length) % mockData.testimonials.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Halo Dreams Marketing!\n\nNama: ${formData.name}\nEmail: ${formData.email}\nWhatsApp: ${formData.whatsapp}\n\nPesan: ${formData.message}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${mockData.contact.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-[#E50914] to-[#004AAD] rounded-lg"></div>
            <h1 className="text-2xl font-bold text-gray-900">Dreams Marketing</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-[#E50914] transition-colors">Beranda</a>
            <a href="#services" className="text-gray-700 hover:text-[#E50914] transition-colors">Layanan</a>
            <a href="#portfolio" className="text-gray-700 hover:text-[#E50914] transition-colors">Portofolio</a>
            <Link to="/blog" className="text-gray-700 hover:text-[#E50914] transition-colors">Blog</Link>
            <a href="#about" className="text-gray-700 hover:text-[#E50914] transition-colors">Tentang</a>
            <a href="#contact" className="text-gray-700 hover:text-[#E50914] transition-colors">Kontak</a>
          </nav>
          <Button className="bg-[#E50914] hover:bg-[#C4070F] text-white">
            Konsultasi Gratis
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-in fade-in-0 slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {mockData.hero.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {mockData.hero.subtitle}
              </p>
              <Button 
                size="lg" 
                className="bg-[#E50914] hover:bg-[#C4070F] text-white px-8 py-4 text-lg transition-all duration-300 hover:scale-105 animate-in fade-in-0 delay-500"
              >
                {mockData.hero.ctaText}
              </Button>
            </div>
            <div className="animate-in fade-in-0 slide-in-from-right-8 duration-1000 delay-300">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Digital Marketing for UMKM" 
                className="rounded-2xl shadow-2xl w-full h-auto transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#F4F4F4]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi digital marketing lengkap yang dirancang khusus untuk kebutuhan UMKM Indonesia
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card 
                  key={service.id} 
                  className="animate-on-scroll bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 group"
                  style={{animationDelay: `${index * 200}ms`}}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#E50914] to-[#004AAD] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Portofolio Kami</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kisah sukses UMKM yang telah kami bantu berkembang melalui strategi digital marketing
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {mockData.portfolio.map((item, index) => (
              <Card 
                key={item.id} 
                className="animate-on-scroll overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer"
                style={{animationDelay: `${index * 200}ms`}}
              >
                <Link to={`/portfolio/${item.id}`}>
                  <div className="relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 text-white">
                        <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">Lihat Detail</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-[#E50914] transition-colors">{item.title}</CardTitle>
                    <CardDescription className="text-gray-600">{item.description}</CardDescription>
                  </CardHeader>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 bg-[#F4F4F4]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Blog & Edukasi</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tips dan insights terbaru seputar digital marketing untuk UMKM Indonesia
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {recentArticles.slice(0, 3).map((article, index) => (
              <Card 
                key={article.id} 
                className="animate-on-scroll overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group bg-white"
                style={{animationDelay: `${index * 200}ms`}}
              >
                <Link to={`/blog/${article.slug}`}>
                  <div className="relative overflow-hidden">
                    <img 
                      src={article.featuredImage} 
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-[#E50914] text-white text-xs">
                        {article.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-[#E50914] transition-colors leading-tight">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 mb-4 line-clamp-2">
                      {article.excerpt}
                    </CardDescription>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.readTime}</span>
                      <div className="flex items-center space-x-1">
                        <span>Baca selengkapnya</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center animate-on-scroll">
            <Button asChild className="bg-[#E50914] hover:bg-[#C4070F] text-white">
              <Link to="/blog">
                <ExternalLink className="h-4 w-4 mr-2" />
                Lihat Semua Artikel
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Testimoni Klien</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kepercayaan dan kepuasan klien adalah prioritas utama kami
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card className="animate-on-scroll bg-white border-0 shadow-xl">
              <CardContent className="p-12 text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl text-gray-700 mb-8 italic leading-relaxed">
                  "{mockData.testimonials[currentTestimonial].testimony}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <img 
                    src={mockData.testimonials[currentTestimonial].avatar} 
                    alt={mockData.testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">{mockData.testimonials[currentTestimonial].name}</p>
                    <p className="text-gray-600">{mockData.testimonials[currentTestimonial].business}</p>
                  </div>
                </div>
                <div className="flex justify-center space-x-4 mt-8">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={prevTestimonial}
                    className="transition-all duration-200 hover:scale-105"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={nextTestimonial}
                    className="transition-all duration-200 hover:scale-105"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#F4F4F4]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <img 
                src={mockData.team.teamImage} 
                alt="Dreams Marketing Team" 
                className="rounded-2xl shadow-2xl w-full h-auto transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="animate-on-scroll">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{mockData.team.title}</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {mockData.team.description}
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#004AAD] mb-2">Visi Kami</h3>
                  <p className="text-gray-600">{mockData.team.vision}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#E50914] mb-2">Misi Kami</h3>
                  <p className="text-gray-600">{mockData.team.mission}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{mockData.contact.title}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {mockData.contact.subtitle}
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="animate-on-scroll bg-white border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Kirim Pesan</CardTitle>
                <CardDescription>Isi form di bawah untuk konsultasi gratis</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input 
                      id="name" 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                    <Input 
                      id="whatsapp" 
                      type="tel" 
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Pesan</Label>
                    <Textarea 
                      id="message" 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="mt-1 h-32 resize-none"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-[#E50914] hover:bg-[#C4070F] text-white py-3 transition-all duration-300 hover:scale-105"
                  >
                    Kirim Pesan
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info & Map */}
            <div className="animate-on-scroll space-y-8">
              <Card className="bg-white border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">Informasi Kontak</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Alamat</h4>
                      <p className="text-gray-600">{mockData.contact.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#004AAD] rounded-full flex items-center justify-center">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <p className="text-gray-600">{mockData.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                      <p className="text-gray-600">+{mockData.contact.whatsapp}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Google Maps */}
              <Card className="bg-white border-0 shadow-xl overflow-hidden">
                <div className="h-64">
                  <iframe
                    src={mockData.contact.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{border: 0}}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Dreams Marketing Location"
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-[#E50914] to-[#004AAD] rounded-lg"></div>
                <h3 className="text-xl font-bold">Dreams Marketing</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Partner terpercaya UMKM Indonesia dalam transformasi digital marketing untuk pertumbuhan bisnis berkelanjutan.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Digital Advertising</li>
                <li>Branding & Design</li>
                <li>Website Development</li>
                <li>Social Media Management</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak</h4>
              <div className="space-y-2 text-gray-400">
                <p>{mockData.contact.address}</p>
                <p>{mockData.contact.email}</p>
                <p>+{mockData.contact.whatsapp}</p>
              </div>
            </div>
          </div>
          <Separator className="my-8 bg-gray-700" />
          <div className="text-center text-gray-400">
            <p>&copy; 2024 Dreams Marketing. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chat Component */}
      <WhatsAppChat />
    </div>
  );
};

export default Home;