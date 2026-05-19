'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/ui/footer';
import Header from '@/components/HomePage/Header';
import { ShoppingCart, Star, Truck, Package } from 'lucide-react';
import Link from 'next/link';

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

export default function BusinessSoftwareCategoryPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const products: Product[] = [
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
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="pt-25">
        <div className="container mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">Business Software</h1>
            <p className="text-zinc-600 dark:text-zinc-400">Powerful software solutions to transform your business operations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 gap-y-6">
            {products.map((product) => (
              <Link key={product.id} href={`/${product.category}/${product.slug}`}>
                <Card className="group cursor-pointer hover:shadow-lg transition-all duration-200 h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    {product.badge && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-green-600 text-white text-xs">
                          {product.badge}
                        </Badge>
                      </div>
                    )}
                    {product.discount && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-red-600 text-white text-xs">
                          -{product.discount}%
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-zinc-900 dark:text-white mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-3">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-zinc-900 dark:text-white">{product.rating}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">({product.reviews} reviews)</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <p className="text-sm text-zinc-500 dark:text-zinc-400 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </p>
                        )}
                        <p className="text-xl font-bold text-zinc-900 dark:text-white">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>

                    <div className="mt-3">
                      {product.inStock ? (
                        <div className="flex items-center text-green-600 text-sm">
                          <Truck className="h-4 w-4 mr-1" />
                          Available
                        </div>
                      ) : (
                        <div className="flex items-center text-red-600 text-sm">
                          <Package className="h-4 w-4 mr-1" />
                          Out of Stock
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
