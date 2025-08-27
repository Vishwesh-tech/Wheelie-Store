import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Crown } from 'lucide-react';
import ferrariImage from '@/assets/product-ferrari.jpg';
import lamboImage from '@/assets/product-lambo.jpg';
import mclarenImage from '@/assets/product-mclaren.jpg';

const LimitedEdition = () => {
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

  // Limited Edition products
  const products = [
    {
      id: 301,
      name: 'Ferrari F40 Racing Edition',
      price: 24.99,
      originalPrice: 29.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 127,
      isLimited: true,
      isNew: false,
      category: 'Limited Edition'
    },
    {
      id: 302,
      name: 'McLaren Speedtail Carbon',
      price: 34.99,
      originalPrice: 39.99,
      image: mclarenImage,
      rating: 4.9,
      reviewCount: 203,
      isLimited: true,
      isNew: true,
      category: 'Limited Edition'
    },
    {
      id: 303,
      name: 'Lamborghini Sián Gold Edition',
      price: 45.99,
      originalPrice: 52.99,
      image: lamboImage,
      rating: 4.9,
      reviewCount: 89,
      isLimited: true,
      isNew: false,
      category: 'Limited Edition'
    },
    {
      id: 304,
      name: 'Aston Martin Valkyrie Track',
      price: 42.99,
      originalPrice: 48.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 156,
      isLimited: true,
      isNew: false,
      category: 'Limited Edition'
    },
    {
      id: 305,
      name: 'Porsche 918 Spyder Weissach',
      price: 39.99,
      originalPrice: 44.99,
      image: mclarenImage,
      rating: 4.7,
      reviewCount: 134,
      isLimited: true,
      isNew: false,
      category: 'Limited Edition'
    },
    {
      id: 306,
      name: 'McLaren P1 GTR Championship',
      price: 47.99,
      originalPrice: 54.99,
      image: lamboImage,
      rating: 4.9,
      reviewCount: 198,
      isLimited: true,
      isNew: true,
      category: 'Limited Edition'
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
                <Crown className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-4xl md:text-6xl font-racing font-bold text-gradient">
                Limited Edition
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Exclusive, rare, and highly sought-after. These premium models are produced in limited quantities for the most discerning collectors.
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
                  Exclusive Collection
                </h2>
                <p className="text-lg text-muted-foreground">
                  {products.length} rare and exclusive limited edition models
                </p>
              </div>
              <Button variant="outline" size="lg" className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300">
                View All Limited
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
                Load More Limited Editions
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

export default LimitedEdition;