'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Footer } from '@/components/ui/footer';
import Header from '@/components/HomePage/Header';
import CategoryDropdown from '@/components/HomePage/CategoryDropdown';
import HeroCarousel from '@/components/HomePage/HeroCarousel';
import Promotions from '@/components/HomePage/Promotions';
import Categories from '@/components/HomePage/Categories';
import ProductsSection from '@/components/HomePage/ProductsSection';

import { Search, ShoppingCart, Star, Tag, Percent, Heart, TrendingUp, Package, Truck, Shield } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  discount?: number;
  badge?: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  productCount: number;
}

interface Promotion {
  id: string;
  title: string;
  description: string;
  discount: number;
  code: string;
  expiryDate: string;
  image: string;
}

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(false);
  const [infiniteLoading, setInfiniteLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);

  // Carousel hero images
  const heroImages = [
    {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop',
      alt: 'Software Solutions',
      title: 'Enterprise Software Solutions',
      description: 'Transform your business with our powerful software systems'
    },
    {
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=400&fit=crop',
      alt: 'Cloud Services',
      title: 'Cloud-Based Services',
      description: 'Scalable and secure cloud solutions for modern businesses'
    },
    {
      src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=400&fit=crop',
      alt: 'Business Tools',
      title: 'Business Management Tools',
      description: 'Streamline your operations with our comprehensive tools'
    }
  ];
  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadProducts(),
        loadCategories(),
        loadPromotions()
      ]);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Initialize displayed products when products are loaded
  useEffect(() => {
    if (products.length > 0 && displayedProducts.length === 0) {
      setDisplayedProducts(products.slice(0, 8));
    }
  }, [products]);

  const loadMoreProducts = () => {
    if (infiniteLoading || !hasMore) return;

    setInfiniteLoading(true);
    setTimeout(() => {
      const currentLength = displayedProducts.length;
      const nextProducts = products.slice(currentLength, currentLength + 4);

      if (nextProducts.length === 0) {
        setHasMore(false);
      } else {
        setDisplayedProducts([...displayedProducts, ...nextProducts]);
      }
      setInfiniteLoading(false);
    }, 1000);
  };

  const loadProducts = async () => {
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Enterprise ERP System',
        slug: 'enterprise-erp-system',
        description: 'Complete enterprise resource planning solution for manufacturing and retail businesses.',
        price: 999.99,
        originalPrice: 1499.99,
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=300&fit=crop',
        category: 'business-software',
        rating: 4.8,
        reviews: 234,
        inStock: true,
        discount: 33,
        badge: 'Best Seller'
      },
      {
        id: '2',
        name: 'Cloud CRM Platform',
        slug: 'cloud-crm-platform',
        description: 'Customer relationship management platform with AI-powered insights and automation.',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=300&fit=crop',
        category: 'business-software',
        rating: 4.7,
        reviews: 567,
        inStock: true,
        badge: 'Popular'
      },
      {
        id: '3',
        name: 'E-commerce Solution',
        slug: 'ecommerce-solution',
        description: 'Full-featured e-commerce platform with payment integration and inventory management.',
        price: 799.99,
        originalPrice: 1199.99,
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=300&fit=crop',
        category: 'ecommerce',
        rating: 4.5,
        reviews: 189,
        inStock: true,
        discount: 33,
        badge: 'New'
      },
      {
        id: '4',
        name: 'HR Management System',
        slug: 'hr-management-system',
        description: 'Comprehensive HR solution for payroll, attendance, and employee management.',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=300&h=300&fit=crop',
        category: 'business-software',
        rating: 4.6,
        reviews: 423,
        inStock: true
      },
      {
        id: '5',
        name: 'Accounting Software',
        slug: 'accounting-software',
        description: 'Professional accounting software with tax compliance and financial reporting.',
        price: 299.99,
        originalPrice: 449.99,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=300&fit=crop',
        category: 'finance',
        rating: 4.4,
        reviews: 156,
        inStock: true,
        discount: 33,
        badge: 'Sale'
      }
    ];
    setProducts(mockProducts);
  };

  const loadCategories = async () => {
    const mockCategories: Category[] = [
      { id: 'business-software', name: 'Business Software', icon: <Package className="h-5 w-5" />, productCount: 245 },
      { id: 'ecommerce', name: 'E-commerce', icon: <Tag className="h-5 w-5" />, productCount: 189 },
      { id: 'finance', name: 'Finance & Accounting', icon: <TrendingUp className="h-5 w-5" />, productCount: 432 },
      { id: 'marketing', name: 'Marketing Tools', icon: <Shield className="h-5 w-5" />, productCount: 178 },
      { id: 'development', name: 'Development Tools', icon: <Package className="h-5 w-5" />, productCount: 298 },
      { id: 'security', name: 'Security Solutions', icon: <Package className="h-5 w-5" />, productCount: 567 }
    ];
    setCategories(mockCategories);
  };

  const loadPromotions = async () => {
    const mockPromotions: Promotion[] = [
      {
        id: '1',
        title: 'Enterprise Bundle - 40% Off',
        description: 'Get our complete business software suite at a special discounted price',
        discount: 40,
        code: 'BUNDLE40',
        expiryDate: '2024-12-31',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop'
      },
      {
        id: '2',
        title: 'Free Setup & Installation',
        description: 'Professional setup and installation included with all enterprise plans',
        discount: 100,
        code: 'FREESETUP',
        expiryDate: '2024-12-25',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop'
      },
      {
        id: '3',
        title: 'Startup Special - 30% Off First Year',
        description: 'Special pricing for startups and small businesses. Launch your business with our tools!',
        discount: 30,
        code: 'STARTUP30',
        expiryDate: '2025-01-31',
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=200&fit=crop'
      }
    ];
    setPromotions(mockPromotions);
  };

  const handleProductClick = (productSlug: string, category: string) => {
    router.push(`/${category}/${productSlug}`);
  };

  
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content with padding to account for fixed header */}
      <div className="pt-27">
        {/* Category Dropdown in Hero Section */}
        <div className="container mx-auto px-4 py-2">
          <CategoryDropdown
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            className="mx-auto max-w-fit"
          />
        </div>

        <HeroCarousel images={heroImages} />

        <Promotions promotions={promotions} />

        <Categories
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <ProductsSection
          products={displayedProducts}
          loading={loading}
          infiniteLoading={infiniteLoading}
          hasMore={hasMore}
          loadMoreProducts={loadMoreProducts}
          onProductClick={handleProductClick}
        />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
