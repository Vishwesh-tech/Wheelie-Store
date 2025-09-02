import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Trophy } from 'lucide-react';
import ferrariImage from '@/assets/collector/collector1.jpg';
import lamboImage from '@/assets/collector/collector2.jpg';
import mclarenImage from '@/assets/collector/collector3.jpg';
import collector4 from '@/assets/collector/collector4.png';
import collector5 from '@/assets/collector/collector5.png';
import collector6 from '@/assets/collector/collector6.png';
import collector9 from '@/assets/collector/collector9.png';
import collector10 from '@/assets/collector/collector10.png';
import collector11 from '@/assets/collector/collector11.png';
import collector12 from '@/assets/collector/collector12.png';
import collector13 from '@/assets/collector/collector13.png';

const CollectorsEdition = () => {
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

  // Collector's Edition products
  const products = [
    {
      id: 501,
      name: 'Ferrari LaFerrari Collectors Edition',
      price: 59.99,
      originalPrice: 69.99,
      image: ferrariImage,
      rating: 5.0,
      reviewCount: 145,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 502,
      name: 'Lamborghini Centenario Premium',
      price: 67.99,
      originalPrice: 74.99,
      image: lamboImage,
      rating: 4.9,
      reviewCount: 189,
      isLimited: true,
      isNew: true,
      category: "Collector's Edition"
    },
    {
      id: 503,
      name: 'McLaren F1 Heritage Collection',
      price: 72.99,
      originalPrice: 82.99,
      image: mclarenImage,
      rating: 5.0,
      reviewCount: 234,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 504,
      name: 'Technic McLaren P1',
      price: 89.99,
      originalPrice: 99.99,
      image: collector4,
      rating: 4.9,
      reviewCount: 167,
      isLimited: true,
      isNew: true,
      category: "Collector's Edition"
    },
    {
      id: 505,
      name: 'Koenigsegg Regera Signature',
      price: 78.99,
      originalPrice: 89.99,
      image: collector5,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 506,
      name: 'Pagani Zonda Cinque Masterpiece',
      price: 94.99,
      originalPrice: 109.99,
      image: collector6,
      rating: 5.0,
      reviewCount: 278,
      isLimited: true,
      isNew: true,
      category: "Collector's Edition"
    },
    
    {
      id: 505,
      name: 'McLaren W1',
      price: 78.99,
      originalPrice: 89.99,
      image: collector9,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 505,
      name: 'Bugatti Chiron Super Sport',
      price: 78.99,
      originalPrice: 89.99,
      image: collector10,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 505,
      name: 'Lotus Evija SuperHunter Edition',
      price: 78.99,
      originalPrice: 89.99,
      image: collector11,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 505,
      name: 'Mercedes-Benz Vision Gran Turismo',
      price: 78.99,
      originalPrice: 89.99,
      image: collector12,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
    },
    {
      id: 505,
      name: 'Bugatti Bolide',
      price: 78.99,
      originalPrice: 89.99,
      image: collector13,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: "Collector's Edition"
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
                  Premium Masterpieces
                </h2>
                <p className="text-lg text-muted-foreground">
                  {products.length} ultra-premium collector's grade models
                </p>
              </div>
              <Button variant="outline" size="lg" className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300">
                View All Masterpieces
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
                Load More Collector's Items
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

export default CollectorsEdition;