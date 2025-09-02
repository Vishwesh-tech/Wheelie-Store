import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Car } from 'lucide-react';
import vintage1 from '@/assets/vintage_cars/vintage1.jpg';
import vintage2 from '@/assets/vintage_cars/vintage2.jpg';
import vintage3 from '@/assets/vintage_cars/vintage3.jpg';
import vintage4 from '@/assets/vintage_cars/vintage4.jpg';
import vintage5 from '@/assets/vintage_cars/vintage5.png';
import vintage6 from '@/assets/vintage_cars/vintage6.png';
import vintage7 from '@/assets/vintage_cars/vintage7.png';
import vintage8 from '@/assets/vintage_cars/vintage8.png';
import vintage9 from '@/assets/vintage_cars/vintage9.png';
import vintage10 from '@/assets/vintage_cars/vintage10.png';
import vintage11 from '@/assets/vintage_cars/vintage11.png';
import vintage12 from '@/assets/vintage_cars/vintage12.png';
import vintage13 from '@/assets/vintage_cars/vintage13.png';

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
      name: '1962 Chevrolet Gasser',
      price: 19.99,
      image: vintage1,
      rating: 4.6,
      reviewCount: 89,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 102,
      name: '57 Ford Thunderbird',
      price: 22.99,
      originalPrice: 27.99,
      image: vintage2,
      rating: 4.7,
      reviewCount: 156,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 103,
      name: 'Volkswagen Beetle Pro',
      price: 18.99,
      image: vintage3,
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
      image: vintage4,
      rating: 4.8,
      reviewCount: 194,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 105,
      name: 'Redline Mongoose',
      price: 20.99,
      image: vintage5,
      rating: 4.4,
      reviewCount: 112,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: "Custom 68's Camaro",
      price: 23.99,
      image: vintage6,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: 'Chevrolet Bel Air',
      price: 23.99,
      image: vintage7,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: 'Volkswagen Beetle',
      price: 23.99,
      image: vintage8,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: '1967 Chevy Camaro',
      price: 23.99,
      image: vintage9,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: 'C2 Chevrolet Corvette',
      price: 23.99,
      image: vintage10,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: 'Volkswagen Beetle Type 1',
      price: 23.99,
      image: vintage11,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: 'Ford Mustang',
      price: 23.99,
      image: vintage12,
      rating: 4.9,
      reviewCount: 167,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 106,
      name: '1948 Chevrolet Fleetmaster Coupe',
      price: 23.99,
      image: vintage13,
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