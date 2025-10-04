import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, Clock, Eye, Calendar, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '../mock/blogData';

export const BlogDetail = () => {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const relatedArticles = article ? getRelatedArticles(article) : [];
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Artikel Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-8">Artikel yang Anda cari tidak tersedia.</p>
          <Button asChild className="bg-[#E50914] hover:bg-[#C4070F] text-white">
            <Link to="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Blog
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const shareUrl = window.location.href;
  const shareTitle = article.title;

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
            <Link to="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Blog
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 bg-[#F4F4F4]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
              <Link to="/" className="hover:text-[#E50914] transition-colors">Beranda</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-[#E50914] transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-gray-900">{article.title}</span>
            </div>

            {/* Article Meta */}
            <div className="mb-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-200">
              <Badge className="bg-[#E50914] text-white mb-4">
                {article.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-300">
              {article.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-400">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>{formatDate(article.publishDate)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{article.readTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>{article.views.toLocaleString()} views</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-500">
              {article.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-600">
            <img 
              src={article.featuredImage} 
              alt={article.title}
              className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <div 
                  className="prose prose-lg max-w-none animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-700"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                  style={{
                    '--tw-prose-body': '#374151',
                    '--tw-prose-headings': '#111827',
                    '--tw-prose-links': '#E50914',
                    '--tw-prose-bold': '#111827',
                    '--tw-prose-counters': '#6B7280',
                    '--tw-prose-bullets': '#D1D5DB',
                    '--tw-prose-hr': '#E5E7EB',
                    '--tw-prose-quotes': '#111827',
                    '--tw-prose-quote-borders': '#E5E7EB',
                    '--tw-prose-captions': '#6B7280',
                    '--tw-prose-code': '#111827',
                    '--tw-prose-pre-code': '#E5E7EB',
                    '--tw-prose-pre-bg': '#1F2937',
                    '--tw-prose-th-borders': '#D1D5DB',
                    '--tw-prose-td-borders': '#E5E7EB',
                  }}
                />

                {/* Social Share */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Bagikan Artikel</h3>
                    <div className="flex items-center space-x-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')}
                        className="text-[#1877F2] border-[#1877F2] hover:bg-[#1877F2] hover:text-white"
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`, '_blank')}
                        className="text-[#1DA1F2] border-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white"
                      >
                        <Twitter className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')}
                        className="text-[#0A66C2] border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                      >
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Author Card */}
                <Card className="border-0 shadow-lg mb-8 sticky top-24">
                  <CardHeader>
                    <CardTitle className="text-lg">Tentang Penulis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-[#E50914] to-[#004AAD] rounded-full flex items-center justify-center text-white font-bold">
                        {article.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{article.author}</p>
                        <p className="text-sm text-gray-600">Digital Marketing Expert</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Spesialis digital marketing dengan pengalaman lebih dari 5 tahun membantu UMKM berkembang.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-[#F4F4F4]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Artikel Terkait</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedArticles.map((relatedArticle, index) => (
                  <Card 
                    key={relatedArticle.id} 
                    className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group bg-white"
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={relatedArticle.featuredImage} 
                        alt={relatedArticle.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-[#E50914] text-white text-xs">
                          {relatedArticle.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-[#E50914] transition-colors leading-tight">
                        <Link to={`/blog/${relatedArticle.slug}`}>
                          {relatedArticle.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600 mb-4 line-clamp-3">
                        {relatedArticle.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{relatedArticle.readTime}</span>
                        <Button 
                          asChild 
                          variant="outline" 
                          size="sm"
                          className="border-[#E50914] text-[#E50914] hover:bg-[#E50914] hover:text-white"
                        >
                          <Link to={`/blog/${relatedArticle.slug}`}>
                            Baca
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#E50914] to-[#004AAD]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-6">
              Butuh Strategi Digital Marketing yang Tepat?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Konsultasikan kebutuhan digital marketing UMKM Anda dengan tim ahli Dreams Marketing.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-[#E50914] hover:bg-gray-100 px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Konsultasi Gratis Sekarang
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

export default BlogDetail;