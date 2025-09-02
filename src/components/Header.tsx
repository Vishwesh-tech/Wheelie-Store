import { Search, ShoppingCart, User, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { products } from "@/lib/products";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/contexts/CartContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { itemCount } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast({
        title: "Signed out",
        description: "You have been successfully signed out.",
      });
      
      navigate("/");
    } catch (error: any) {
      toast({
        title: "Sign out failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const categories = [
    { name: 'New Arrivals', path: '/new-arrivals' },
    { name: 'Classic Cars', path: '/classic-cars' },
    { name: 'Tracks & Playsets', path: '/tracks-playsets' },
    { name: 'Collector\'s Edition', path: '/collectors-edition' }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?query=${encodeURIComponent(search)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-sm">
      {/* Top Bar */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-4 h-10 flex items-center justify-between text-sm">
          <div className="text-muted-foreground">
            Free shipping on orders over $50 | 24/7 Racing Support
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-racing font-bold text-gradient">
              WHEELIE
            </div>
            <div className="text-sm font-medium text-muted-foreground">STORE</div>
          </Link>
        </div>

        {/* Search Bar - Desktop */}
        <form className="hidden md:flex flex-1 max-w-2xl mx-8" onSubmit={handleSearch}>
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search for Hot Wheels cars, tracks, sets..."
              className="pl-10 pr-4 h-11 bg-muted/50 border-muted focus:border-primary transition-colors"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <Button 
              size="sm" 
              className="absolute right-1 top-1/2 transform -translate-y-1/2 btn-speed h-9"
              type="submit"
            >
              Search
            </Button>
          </div>
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Account */}
          {!loading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>Account</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => navigate("/account")}>
                    <User className="mr-2 h-4 w-4" />
                    My Account
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate("/auth")}
                className="hidden md:flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </Button>
            )
          )}

          {/* Cart */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="relative"
            onClick={() => navigate('/cart')}
          >
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center bg-primary text-primary-foreground text-xs"
                variant="secondary"
              >
                {itemCount}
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
              <Link
                key={category.name}
                to={category.path}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:text-fire"
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <form className="relative" onSubmit={handleSearch}>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search Hot Wheels..."
                className="pl-10 bg-muted/50"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </form>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              {!loading && (
                user ? (
                  <>
                    <Button variant="ghost" className="w-full justify-start" onClick={() => navigate("/account")}>
                      <User className="h-4 w-4 mr-2" />
                      My Account
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" onClick={handleSignOut}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <Button variant="ghost" className="w-full justify-start" onClick={() => navigate("/auth")}>
                    <User className="h-4 w-4 mr-2" />
                    Sign In
                  </Button>
                )
              )}
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={category.path}
                  className="block w-full text-left py-2 text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  {category.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;