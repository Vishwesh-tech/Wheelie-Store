import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import classicImage from '@/assets/category-classic.jpg';
import tracksImage from '@/assets/category-tracks.jpg';
import limitedImage from '@/assets/category-limited.jpg';

const FeaturedCategories = () => {
  const categories = [
    {
      id: 'classic-cars',
      title: 'Classic Cars',
      description: 'Timeless Hot Wheels favorites',
      image: classicImage,
      count: '2,500+ Models',
      color: 'from-primary to-primary-glow'
    },
    {
      id: 'tracks-playsets',
      title: 'Tracks & Sets',
      description: 'Build epic racing adventures',
      image: tracksImage,
      count: '150+ Sets',
      color: 'from-secondary to-secondary-glow'
    },
    {
      id: 'collectors-edition',
      title: 'Limited Edition',
      description: 'Rare collector\'s treasures',
      image: limitedImage,
      count: '300+ Exclusive',
      color: 'from-accent to-accent-glow'
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-racing font-bold text-gradient mb-4">
            Featured Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our premium Hot Wheels collections, from classic cars to limited editions
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <Card 
              key={category.id} 
              className="group card-hover cursor-pointer overflow-hidden border-0 bg-card shadow-lg"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  
                  {/* Count Badge */}
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur rounded-full px-3 py-1 text-sm font-semibold">
                    {category.count}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-racing font-bold mb-2">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  
                    <Button
                      variant="ghost"
                      className="group/btn p-0 h-auto text-primary hover:bg-muted/60 hover:text-primary"
                      onClick={() => window.location.href = `/${category.id}`}
                    >
                      Shop Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Categories */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="px-8 hover:btn-speed transition-all duration-300">
            View All Categories
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;