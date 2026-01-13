'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { ModeToggle } from '@/components/theme-toggle';

export default function Header() {
  const { items } = useCartStore();

  return (
    <header className="border-b border-gray-800 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            BottleWrap
          </Link>
          
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-gray-300 hover:text-white transition">
              Products
            </Link>
            <Link href="/customizer/new" className="text-gray-300 hover:text-white transition">
              Customize
            </Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-white transition">
              Dashboard
            </Link>
            <Link href="/login" className="text-gray-300 hover:text-white transition">
              Login
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <ModeToggle />
            <Link href="/cart" className="relative text-gray-300 hover:text-white transition">
              🛒
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
