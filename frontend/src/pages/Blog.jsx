import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';
import { ArrowLeft, Clock, Eye, Search, TrendingUp, Calendar, User } from 'lucide-react';
import { blogCategories, recentArticles, popularArticles, getArticlesByCategory } from '../mock/blogData';

export const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [articles, setArticles] = useState(recentArticles);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let filteredArticles = getArticlesByCategory(selectedCategory);
    
    if (searchTerm) {
      filteredArticles = filteredArticles.filter(article => 
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setArticles(filteredArticles);
  }, [selectedCategory, searchTerm]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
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
          <Button asChild variant="outline" className="border-[#E50914] text-[#E50914] hover:bg-[#E50914] hover:text-white">
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-[#F4F4F4] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
              Blog & Edukasi
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-200">
              Artikel, tips, dan insights terbaru seputar digital marketing untuk UMKM Indonesia
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-400">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Cari artikel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 w-full border-gray-200 focus:border-[#E50914] focus:ring-[#E50914]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Kategori</h3>
              <div className="flex flex-wrap gap-3">
                {blogCategories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`${selectedCategory === category.id 
                      ? 'bg-[#E50914] hover:bg-[#C4070F] text-white' 
                      : 'border-gray-300 text-gray-600 hover:border-[#E50914] hover:text-[#E50914]'
                    }`}
                  >
                    {category.name} ({category.count})
                  </Button>
                ))}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="space-y-8">
              {articles.length > 0 ? (
                articles.map((article, index) => (
                  <Card 
                    key={article.id} 
                    className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group animate-in fade-in-0 slide-in-from-bottom-4"
                    style={{animationDelay: `${index * 100}ms`}}
                  >
                    <div className="grid md:grid-cols-3 gap-0">
                      {/* Featured Image */}
                      <div className="md:col-span-1 relative overflow-hidden">
                        <img 
                          src={article.featuredImage} 
                          alt={article.title}
                          className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-[#E50914] text-white">
                            {blogCategories.find(cat => cat.id === article.category)?.name}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="md:col-span-2">
                        <CardHeader className="pb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{formatDate(article.publishDate)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{article.readTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views.toLocaleString()}</span>
                            </div>
                          </div>
                          <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-[#E50914] transition-colors leading-tight">
                            <Link to={`/blog/${article.slug}`}>
                              {article.title}
                            </Link>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-gray-600 leading-relaxed mb-6">
                            {article.excerpt}
                          </CardDescription>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {article.tags.slice(0, 3).map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          
                          {/* Author & Read More */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                              <User className="h-4 w-4" />
                              <span>{article.author}</span>
                            </div>
                            <Button 
                              asChild 
                              variant="outline"
                              className="border-[#E50914] text-[#E50914] hover:bg-[#E50914] hover:text-white"
                            >
                              <Link to={`/blog/${article.slug}`}>
                                Baca Selengkapnya
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Search className="h-16 w-16 mx-auto mb-4" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Artikel Tidak Ditemukan</h3>
                  <p className="text-gray-600">Coba gunakan kata kunci lain atau pilih kategori yang berbeda.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Popular Articles */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-[#E50914]" />
                    <span>Artikel Populer</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                      <div key={article.id}>
                        <Link 
                          to={`/blog/${article.slug}`}
                          className="block group"
                        >
                          <div className="flex space-x-3">
                            <img 
                              src={article.featuredImage} 
                              alt={article.title}
                              className="w-16 h-16 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-gray-900 group-hover:text-[#E50914] transition-colors leading-tight mb-2">
                                {article.title}
                              </h4>
                              <div className="flex items-center space-x-2 text-xs text-gray-500">
                                <Eye className="h-3 w-3" />
                                <span>{article.views.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                        {index < popularArticles.length - 1 && (
                          <Separator className="mt-4" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter Signup */}
              <Card className="border-0 shadow-lg bg-gradient-to-r from-[#E50914] to-[#004AAD] text-white">
                <CardHeader>
                  <CardTitle>Newsletter</CardTitle>
                  <CardDescription className="text-white/90">
                    Dapatkan tips digital marketing terbaru langsung di inbox Anda
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Email Anda"
                      className="bg-white text-gray-900 border-0"
                    />
                    <Button className="w-full bg-white text-[#E50914] hover:bg-gray-100">
                      Subscribe
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Categories */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Kategori</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {blogCategories.filter(cat => cat.id !== 'all').map((category) => (
                      <Button
                        key={category.id}
                        variant="ghost"
                        className="w-full justify-between text-left hover:bg-[#F4F4F4]"
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <span>{category.name}</span>
                        <Badge variant="secondary">{category.count}</Badge>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-[#F4F4F4]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Butuh Bantuan Digital Marketing?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Konsultasikan strategi digital marketing terbaik untuk UMKM Anda bersama tim ahli Dreams Marketing.
            </p>
            <Button 
              size="lg" 
              className="bg-[#E50914] hover:bg-[#C4070F] text-white px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Konsultasi Gratis
            </Button>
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
                <p>Jl. Merdeka No. 123, Jakarta Pusat 10110</p>
                <p>info@dreamsmarketing.com</p>
                <p>+6281234567890</p>
              </div>
            </div>
          </div>
          <Separator className="my-8 bg-gray-700" />
          <div className="text-center text-gray-400">
            <p>&copy; 2024 Dreams Marketing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Blog;