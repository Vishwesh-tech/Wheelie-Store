import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight, CircuitBoard } from 'lucide-react';
import categoryTracksImage from '@/assets/category-tracks.jpg';

const TracksPlaysets = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // Tracks & Playsets products
  const products = [
    {
      id: 401,
      name: 'Ultimate Speedway Track Set',
      price: 89.99,
      originalPrice: 99.99,
      image: categoryTracksImage,
      rating: 4.8,
      reviewCount: 267,
      isLimited: false,
      isNew: true,
      category: 'Tracks & Playsets'
    },
    {
      id: 402,
      name: 'Mega Loop Challenge Track',
      price: 65.99,
      image: categoryTracksImage,
      rating: 4.6,
      reviewCount: 189,
      isLimited: false,
      isNew: false,
      category: 'Tracks & Playsets'
    },
    {
      id: 403,
      name: 'Super Speed Blaster Set',
      price: 79.99,
      originalPrice: 89.99,
      image: categoryTracksImage,
      rating: 4.7,
      reviewCount: 145,
      isLimited: false,
      isNew: true,
      category: 'Tracks & Playsets'
    },
    {
      id: 404,
      name: 'City Crash Course Playset',
      price: 54.99,
      image: categoryTracksImage,
      rating: 4.5,
      reviewCount: 98,
      isLimited: false,
      isNew: false,
      category: 'Tracks & Playsets'
    },
    {
      id: 405,
      name: 'Dragon Destroyer Track',
      price: 72.99,
      originalPrice: 79.99,
      image: categoryTracksImage,
      rating: 4.8,
      reviewCount: 234,
      isLimited: true,
      isNew: false,
      category: 'Tracks & Playsets'
    },
    {
      id: 406,
      name: 'Turbo Boost Launch Set',
      price: 95.99,
      image: categoryTracksImage,
      rating: 4.9,
      reviewCount: 312,
      isLimited: false,
      isNew: true,
      category: 'Tracks & Playsets'
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-background to-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-4">
                <CircuitBoard className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-4xl md:text-6xl font-racing font-bold text-gradient">
                Tracks & Playsets
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Build epic racing adventures with our premium track sets and playsets. Create the ultimate Hot Wheels racing experience at home.
              </p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-racing font-bold text-foreground mb-4">
                  Racing Adventure Sets
                </h2>
                <p className="text-lg text-muted-foreground">
                  {products.length} exciting track sets and playsets for endless fun
                </p>
              </div>
              <Button variant="outline" size="lg" className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300">
                View All Sets
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <div 
                  key={product.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard {...product} onOpenModal={handleOpenModal} />
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button size="lg" className="btn-electric px-8">
                Load More Track Sets
              </Button>
            </div>
          </div>
        </section>

        {/* Product Modal */}
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </main>
      <Footer />
    </>
  );
};

export default TracksPlaysets;