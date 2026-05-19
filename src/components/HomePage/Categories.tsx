'use client';

import Link from 'next/link';

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  productCount: number;
}

interface CategoriesProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function Categories({ categories, selectedCategory, setSelectedCategory }: CategoriesProps) {
  return (
    <section className="container mx-auto px-4 py-8 mb-8">
      <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6 text-center">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/${category.id}`}
            className={`p-4 rounded-lg border-2 transition-all ${selectedCategory === category.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600'
              }`}
          >
            <div className="flex flex-col items-center space-y-2">
              {category.icon}
              <span className="text-sm font-medium text-zinc-900 dark:text-white">{category.name}</span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">{category.productCount} items</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
