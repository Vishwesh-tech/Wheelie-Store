import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import ferrariImage from '@/assets/product-ferrari.jpg';
import lamboImage from '@/assets/product-lambo.jpg';
import mclarenImage from '@/assets/product-mclaren.jpg';

const NewArrivals = () => {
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

  // New Arrivals products
  const products = [
    {
      id: 201,
      name: 'McLaren Speedtail Carbon',
      price: 34.99,
      originalPrice: 39.99,
      image: mclarenImage,
      rating: 4.9,
      reviewCount: 203,
      isLimited: false,
      isNew: true,
      category: 'New Arrivals'
    },
    {
      id: 202,
      name: 'Bugatti Chiron Super Sport',
      price: 29.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 147,
      isLimited: false,
      isNew: true,
      category: 'New Arrivals'
    },
    {
      id: 203,
      name: 'Koenigsegg Jesko Attack',
      price: 32.99,
      originalPrice: 36.99,
      image: lamboImage,
      rating: 4.7,
      reviewCount: 89,
      isLimited: false,
      isNew: true,
      category: 'New Arrivals'
    },
    {
      id: 204,
      name: 'Pagani Huayra Roadster',
      price: 31.99,
      image: mclarenImage,
      rating: 4.9,
      reviewCount: 156,
      isLimited: false,
      isNew: true,
      category: 'New Arrivals'
    },
    {
      id: 205,
      name: 'Rimac Nevera Electric',
      price: 35.99,
      originalPrice: 41.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 234,
      isLimited: false,
      isNew: true,
      category: 'New Arrivals'
    },
    {
      id: 206,
      name: 'Pininfarina Battista',
      price: 38.99,
      image: lamboImage,
      rating: 4.9,
      reviewCount: 178,
      isLimited: false,
      isNew: true,
      category: 'New Arrivals'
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
                <Sparkles className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-4xl md:text-6xl font-racing font-bold text-gradient">
                New Arrivals
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The latest and greatest Hot Wheels models fresh from the track. Be the first to own these cutting-edge automotive marvels.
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
                  Latest Releases
                </h2>
                <p className="text-lg text-muted-foreground">
                  {products.length} brand new models just arrived
                </p>
              </div>
              <Button variant="outline" size="lg" className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300">
                View All New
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
                Load More New Arrivals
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

export default NewArrivals;