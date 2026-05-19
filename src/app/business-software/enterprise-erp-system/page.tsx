'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/ui/footer';
import Header from '@/components/HomePage/Header';
import { ArrowLeft, ShoppingCart, Star, Heart, Truck, Package, Shield, Minus, Plus } from 'lucide-react';

interface ProductDetail {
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
  specifications?: Record<string, string>;
  features?: string[];
  warranty?: string;
  shipping?: string;
  returnPolicy?: string;
}

export default function ProductDetailPage() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const product: ProductDetail = {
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
    badge: 'Best Seller',
    specifications: {
      'Deployment': 'Cloud & On-premise',
      'Users': 'Unlimited',
      'Modules': 'Finance, HR, Inventory, Sales',
      'Support': '24/7 Premium',
      'Integration': 'API Available'
    },
    features: [
      'Complete ERP solution for enterprises',
      'Real-time inventory management',
      'Automated financial reporting',
      'Multi-location support',
      'Customizable workflows'
    ],
    warranty: 'Lifetime updates included',
    shipping: 'Digital delivery - Instant access',
    returnPolicy: '30-day money-back guarantee'
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product.inStock ? 10 : 999)) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="pt-25">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-600 text-white">
                        {product.badge}
                      </Badge>
                    </div>
                  )}
                  {product.discount && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-red-600 text-white">
                        -{product.discount}%
                      </Badge>
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">{product.name}</h2>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          <span className="text-lg font-medium text-zinc-900 dark:text-white">{product.rating}</span>
                          <span className="text-sm text-zinc-500 dark:text-zinc-400">({product.reviews} reviews)</span>
                        </div>
                        {product.inStock ? (
                          <Badge className="bg-green-600 text-white">
                            Available
                          </Badge>
                        ) : (
                          <Badge className="bg-red-600 text-white">
                            Out of Stock
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <div className="flex items-center space-x-2">
                            <p className="text-lg text-zinc-500 dark:text-zinc-400 line-through">
                              ${product.originalPrice.toFixed(2)}
                            </p>
                            <Badge className="bg-red-600 text-white ml-2">
                              Save ${(product.originalPrice - product.price).toFixed(2)}
                            </Badge>
                          </div>
                        )}
                        <p className="text-3xl font-bold text-zinc-900 dark:text-white">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center space-x-4">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Purchase License
                        </Button>
                        <Button className="bg-green-600 hover:bg-green-700">
                          Start Free Trial
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      License Duration
                    </label>
                    <div className="flex items-center space-x-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-medium text-zinc-900 dark:text-white min-w-[3rem] text-center">
                        {quantity} Year{quantity > 1 ? 's' : ''}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= (product.inStock ? 10 : 999)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {product.features && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Features</h3>
                      <ul className="space-y-2">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-start text-sm text-zinc-600 dark:text-zinc-400">
                            <Shield className="h-4 w-4 mr-2 mt-0.5 text-green-600" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {product.specifications && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Specifications</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(product.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{key}:</span>
                            <span className="text-sm text-zinc-600 dark:text-zinc-400">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {product.warranty && (
                      <div>
                        <Package className="h-4 w-4 mr-2" />
                        <span>Updates: {product.warranty}</span>
                      </div>
                    )}
                    {product.shipping && (
                      <div>
                        <Truck className="h-4 w-4 mr-2" />
                        <span>Delivery: {product.shipping}</span>
                      </div>
                    )}
                    {product.returnPolicy && (
                      <div>
                        <Shield className="h-4 w-4 mr-2" />
                        <span>Guarantee: {product.returnPolicy}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-3">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button className="w-full justify-start" variant="outline">
                      <Heart className="h-4 w-4 mr-2" />
                      Add to Wishlist
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Package className="h-4 w-4 mr-2" />
                      View Documentation
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Shield className="h-4 w-4 mr-2" />
                      Contact Sales
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-3">Product Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">Category:</span>
                      <span className="font-medium text-zinc-900 dark:text-white capitalize">{product.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">License ID:</span>
                      <span className="font-medium text-zinc-900 dark:text-white">{product.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">Availability:</span>
                      <span className="font-medium text-zinc-900 dark:text-white">
                        {product.inStock ? 'Available' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
