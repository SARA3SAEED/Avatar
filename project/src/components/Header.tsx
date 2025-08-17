import React from 'react';
import { ShoppingCart, Mountain } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const navItems = [
    'HIKE', 'CAMP', 'CLIMB', 'CYCLE', 'SNOW', 'PADDLE', 'YOGA'
  ];

  return (
    <header className="bg-black/30 backdrop-blur-sm border-b border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Mountain className="w-8 h-8 text-white" />
            <span className="text-white font-bold text-lg">Trailblazers Outdoor Gear</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                className="text-white/80 hover:text-white transition-colors duration-200 font-medium"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Cart */}
          <button className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <span>CART ({cartCount})</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden pb-4">
          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <button
                key={item}
                className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {item}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;