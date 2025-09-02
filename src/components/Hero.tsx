import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Star } from 'lucide-react';
import heroImage from '@/assets/hero-car.jpg';

const Hero = () => {
  return (
    <section className="relative bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hot Wheels Racing Car"
          className="w-full h-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-secondary/20 to-accent/30" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl">
          {/* Announcement Badge */}
          <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur border border-background/20 rounded-full px-4 py-2 mb-6 animate-speed-slide">
            <Star className="h-4 w-4 text-accent animate-race-pulse" />
            <span className="text-sm font-medium text-background">New Limited Edition Collection Available</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-racing font-bold text-background mb-6 animate-speed-slide">
            ULTIMATE
            <span className="block text-accent animate-float">HOT WHEELS</span>
            <span className="block text-secondary">COLLECTION</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-background/90 mb-8 max-w-2xl animate-speed-slide">
            Discover rare finds, limited editions, and classic favorites. 
            The world's largest selection of Hot Wheels cars and collectibles.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-speed-slide">
            <Button size="lg" className="btn-fire text-lg px-8 py-6 group">
              Shop Collection
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"/>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 bg-background/10 backdrop-blur border-background/30 text-background hover:bg-background/20"
              onClick={() => window.location.href = '/new-arrivals'}
            >
              <Zap className="mr-2 h-5 w-5" />
              New Arrivals
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 animate-speed-slide">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-racing font-bold text-background">5K+</div>
              <div className="text-sm text-background/80">Models Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-racing font-bold text-background">50+</div>
              <div className="text-sm text-background/80">Years of Racing</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-racing font-bold text-background">1M+</div>
              <div className="text-sm text-background/80">Happy Collectors</div>
            </div>
          </div>
        </div>
      </div>

      {/* Racing Track Lines */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent opacity-60" />
      <div className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent via-primary to-secondary opacity-40" />
    </section>
  );
};

export default Hero;