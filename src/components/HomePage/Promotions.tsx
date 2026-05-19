'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Promotion {
  id: string;
  title: string;
  description: string;
  discount: number;
  code: string;
  expiryDate: string;
  image: string;
}

interface PromotionsProps {
  promotions: Promotion[];
}

export default function Promotions({ promotions }: PromotionsProps) {
  return (
    <section className="container mx-auto px-4 py-8 mb-8">
      <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6 text-center">Special Offers</h2>
      
      {/* Mobile Horizontal Scroll */}
      <div className="sm:hidden">
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          {promotions.map((promo) => (
            <div key={promo.id} className="flex-none w-80">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                <div className="relative">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-red-600 text-white">
                      {promo.discount}% OFF
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">{promo.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">{promo.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Use code:</p>
                      <p className="font-mono text-sm font-bold text-blue-600">{promo.code}</p>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Expires {promo.expiryDate}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Regular Grid */}
      <div className="hidden sm:block">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promotions.map((promo) => (
            <Card key={promo.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-red-600 text-white">
                    {promo.discount}% OFF
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">{promo.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">{promo.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Use code:</p>
                    <p className="font-mono text-sm font-bold text-blue-600">{promo.code}</p>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Expires {promo.expiryDate}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
