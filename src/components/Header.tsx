import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3);

  const categories = [
    'New Arrivals',
    'Limited Edition',
    'Classic Cars',
    'Tracks & Playsets',
    'Collector\'s Edition'
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-sm">
      {/* Top Bar */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-4 h-10 flex items-center justify-between text-sm">
          <div className="text-muted-foreground">
            Free shipping on orders over $50 | 24/7 Racing Support
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">Track Order</span>
            <span className="text-muted-foreground">Help</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-racing font-bold text-gradient">
            WHEELIE
          </div>
          <div className="text-sm font-medium text-muted-foreground">STORE</div>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search for Hot Wheels cars, tracks, sets..."
              className="pl-10 pr-4 h-11 bg-muted/50 border-muted focus:border-primary transition-colors"
            />
            <Button 
              size="sm" 
              className="absolute right-1 top-1/2 transform -translate-y-1/2 btn-speed h-9"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Account */}
          <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Account</span>
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="sm" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center bg-primary text-primary-foreground text-xs"
                variant="secondary"
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Categories Navigation - Desktop */}
      <div className="hidden md:block border-t border-border/50">
        <div className="container mx-auto px-4 h-12 flex items-center">
          <nav className="flex items-center gap-8">
            {categories.map((category) => (
              <button
                key={category}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:text-fire"
              >
                {category}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search Hot Wheels..."
                className="pl-10 bg-muted/50"
              />
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                <User className="h-4 w-4 mr-2" />
                Account
              </Button>
              {categories.map((category) => (
                <button
                  key={category}
                  className="block w-full text-left py-2 text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;