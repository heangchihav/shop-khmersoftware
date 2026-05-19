'use client';

import Link from 'next/link';
import { Tag, TrendingUp, Package, Shield, Home } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  productCount: number;
}

interface CategoryDropdownProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  className?: string;
}

export default function CategoryDropdown({
  categories,
  selectedCategory,
  setSelectedCategory,
  className = ""
}: CategoryDropdownProps) {
  const getIconForCategory = (iconName: string) => {
    switch (iconName) {
      case 'Package': return <Package className="h-4 w-4" />;
      case 'Tag': return <Tag className="h-4 w-4" />;
      case 'TrendingUp': return <TrendingUp className="h-4 w-4" />;
      case 'Shield': return <Shield className="h-4 w-4" />;
      case 'Home': return <Home className="h-4 w-4" />;
      default: return <Package className="h-4 w-4" />;
    }
  };

  return (
    <div className={`py-2 ${className}`}>
      <div className="flex items-center space-x-3 overflow-x-auto scrollbar-hide">
        <Link
          href="/"
          className={`whitespace-nowrap px-3 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'all'
            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
        >
          All Categories
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/${category.id}`}
            className={`whitespace-nowrap flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category.id
              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
              : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
          >
            {category.icon || getIconForCategory('Package')}
            <span>{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
