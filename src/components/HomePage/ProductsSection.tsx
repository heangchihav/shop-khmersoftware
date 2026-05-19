'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star, Truck, Package } from 'lucide-react';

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

interface ProductsSectionProps {
  products: Product[];
  loading: boolean;
  infiniteLoading: boolean;
  hasMore: boolean;
  loadMoreProducts: () => void;
  onProductClick: (productSlug: string, category: string) => void;
}

export default function ProductsSection({ 
  products, 
  loading, 
  infiniteLoading, 
  hasMore, 
  loadMoreProducts, 
  onProductClick 
}: ProductsSectionProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
          All Products
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Showing {products.length} products
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">Loading products...</p>
        </div>
      ) : (
        <>
          {/* Mobile Horizontal Scroll */}
          <div className="sm:hidden mb-8">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">Featured Products</h3>
            <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
              {products.slice(0, 6).map((product) => (
                <div key={product.id} className="flex-none w-72">
                  <Card className="group cursor-pointer hover:shadow-lg transition-all duration-200 h-full" onClick={() => onProductClick(product.slug, product.category)}>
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
                      <p className="hidden sm:block text-sm text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-3">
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
                            In Stock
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
                </div>
              ))}
            </div>
          </div>

          {/* Regular Grid */}
          <div className="hidden sm:block">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 gap-y-6 sm:gap-4 container mx-auto px-4">
              {products.map((product) => (
                <Card key={product.id} className="group cursor-pointer hover:shadow-lg transition-all duration-200" onClick={() => onProductClick(product.slug, product.category)}>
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
                    <p className="hidden sm:block text-sm text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-3">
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
                          In Stock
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
              ))}
            </div>
          </div>

          {/* Load More Button */}
          <div className="text-center py-4">
            {infiniteLoading && (
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            )}
            {!hasMore && products.length > 0 && (
              <Button onClick={loadMoreProducts} className="bg-blue-600 hover:bg-blue-700 text-white">
                Load More Products
              </Button>
            )}
            {!hasMore && products.length > 0 && (
              <div className="text-center py-4">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  You've reached the end of our product catalog
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
