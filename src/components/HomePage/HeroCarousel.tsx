'use client';

import { Carousel } from '@/components/ui/carousel';

interface HeroCarouselProps {
  images: Array<{
    src: string;
    alt: string;
    title: string;
    description: string;
  }>;
  autoSlide?: boolean;
  autoSlideInterval?: number;
}

export default function HeroCarousel({ images, autoSlide = true, autoSlideInterval = 4000 }: HeroCarouselProps) {
  return (
    <section className="container mx-auto px-4">
      <Carousel images={images} autoSlide={autoSlide} autoSlideInterval={autoSlideInterval} />
    </section>
  );
}
