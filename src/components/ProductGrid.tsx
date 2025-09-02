import { useState } from 'react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ferrariImage from '@/assets/collector1.jpg';
import lamboImage from '@/assets/collector/collector2.jpg';
import mclarenImage from '@/assets/collector/collector3.jpg';
import mclearenW1 from '@/assets/collector/collector7.png';
import volkswagen from '@/assets/vintage_cars/vintage11.png';
import set4 from '@/assets/set/set4.jpg';
import NewArrivals from '@/pages/NewArrivals';

const ProductGrid = () => {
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

  // Mock product data
  const products = [
    {
      id: 1,
      name: 'Ferrari F40 Racing Edition',
      price: 24.99,
      originalPrice: 29.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 127,
      isLimited: true,
      isNew: false,
      category: 'Sports Cars'
    },
    {
      id: 2,
      name: 'Lamborghini Countach Classic',
      price: 19.99,
      image: lamboImage,
      rating: 4.6,
      reviewCount: 89,
      isLimited: false,
      isNew: true,
      category: 'Classic Cars'
    },
    {
      id: 3,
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
      id: 4,
      name: 'McLaren W1',
      price: 24.99,
      originalPrice: 29.99,
      image: mclearenW1,
      rating: 4.8,
      reviewCount: 127,
      isLimited: false,
      isNew: false,
      category: 'Sports Cars'
    },
    {
      id: 5,
      name: 'Volkswagen Beetle Type 1',
      price: 19.99,
      image: volkswagen,
      rating: 4.6,
      reviewCount: 89,
      isLimited: false,
      isNew: false,
      category: 'Classic Cars'
    },
    {
      id: 6,
      name: 'City Crash Course Playset',
      price: 34.99,
      image: set4,
      rating: 4.9,
      reviewCount: 203,
      isLimited: true,
      isNew: false,
      category: 'New'
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-racing font-bold text-gradient mb-4">
              Hot Deals
            </h2>
            <p className="text-lg text-muted-foreground">
              Limited time offers on premium Hot Wheels models
            </p>
          </div>
          <Button variant="outline" size="lg" className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300">
            View All Products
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
            <Button
            size="lg"
            className="btn-electric px-8"
            onClick={() => window.location.href = '/new-arrivals'}
            >
            Load More Products
            </Button>
        </div>

        {/* Product Modal */}
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </section>
  );
};

export default ProductGrid;