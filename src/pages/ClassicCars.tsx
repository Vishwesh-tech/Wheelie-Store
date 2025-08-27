import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Car } from 'lucide-react';
import ferrariImage from '@/assets/product-ferrari.jpg';
import lamboImage from '@/assets/product-lambo.jpg';
import mclarenImage from '@/assets/product-mclaren.jpg';

const ClassicCars = () => {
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

  // Classic Cars products
  const products = [
    {
      id: 101,
      name: 'Lamborghini Countach Classic',
      price: 19.99,
      image: lamboImage,
      rating: 4.6,
      reviewCount: 89,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 102,
      name: 'Ferrari 250 GTO Vintage',
      price: 22.99,
      originalPrice: 27.99,
      image: ferrariImage,
      rating: 4.7,
      reviewCount: 156,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 103,
      name: 'Porsche 911 Turbo Classic',
      price: 18.99,
      image: mclarenImage,
      rating: 4.5,
      reviewCount: 78,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 104,
      name: 'Mustang Shelby GT500 Heritage',
      price: 21.99,
      originalPrice: 25.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 194,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 105,
      name: 'Corvette Stingray Classic',
      price: 20.99,
      image: lamboImage,
      rating: 4.4,
      reviewCount: 112,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: 'Jaguar E-Type Vintage',
      price: 23.99,
      image: mclarenImage,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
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
                <Car className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-4xl md:text-6xl font-racing font-bold text-gradient">
                Classic Cars
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Timeless automotive legends recreated in stunning detail. Discover the golden age of racing with our premium classic car collection.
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
                  Featured Classic Models
                </h2>
                <p className="text-lg text-muted-foreground">
                  {products.length} classic automotive masterpieces
                </p>
              </div>
              <Button variant="outline" size="lg" className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300">
                View All Models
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
                Load More Classics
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

export default ClassicCars;