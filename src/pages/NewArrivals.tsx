import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import ferrariImage from "@/assets/collector/collector1.jpg";
import lamboImage from "@/assets/collector/collector2.jpg";
import mclarenImage from "@/assets/product-mclaren.jpg";
import set4 from '@/assets/set/set4.jpg';
import set5 from '@/assets/set/set5.jpg';
import set6 from '@/assets/set/set6.jpg';
import vintage7 from '@/assets/vintage_cars/vintage7.png';
import vintage8 from '@/assets/vintage_cars/vintage8.png';
import vintage9 from '@/assets/vintage_cars/vintage9.png';
import collector4 from '@/assets/collector/collector4.png';
import collector5 from '@/assets/collector/collector5.png';
import collector6 from '@/assets/collector/collector6.png';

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
      name: "McLaren Speedtail Carbon",
      price: 34.99,
      originalPrice: 39.99,
      image: mclarenImage,
      rating: 4.9,
      reviewCount: 203,
      isLimited: false,
      isNew: true,
      category: "New Arrivals",
    },
    {
      id: 202,
      name: "Bugatti Chiron Super Sport",
      price: 29.99,
      image: ferrariImage,
      rating: 4.8,
      reviewCount: 147,
      isLimited: false,
      isNew: true,
      category: "New Arrivals",
    },
    {
      id: 203,
      name: "Lamborghini Centenario Premium",
      price: 32.99,
      originalPrice: 36.99,
      image: lamboImage,
      rating: 4.7,
      reviewCount: 89,
      isLimited: false,
      isNew: true,
      category: "New Arrivals",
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
      id: 404,
      name: "City Crash Course Playset",
      price: 54.99,
      image: set4,
      rating: 4.5,
      reviewCount: 98,
      isLimited: false,
      isNew: false,
      category: "Tracks & Playsets",
    },
    {
      id: 405,
      name: "Dragon Destroyer Track",
      price: 72.99,
      originalPrice: 79.99,
      image: set5,
      rating: 4.8,
      reviewCount: 234,
      isLimited: true,
      isNew: false,
      category: "Tracks & Playsets",
    },
    {
      id: 406,
      name: "Turbo Boost Launch Set",
      price: 95.99,
      image: set6,
      rating: 4.9,
      reviewCount: 312,
      isLimited: false,
      isNew: true,
      category: "Tracks & Playsets",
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
                  Latest Releases
                </h2>
                <p className="text-lg text-muted-foreground">
                  {products.length} brand new models just arrived
                </p>
              </div>
              <Button
                variant="outline"
                size="lg"
                className="mt-4 md:mt-0 hover:btn-speed transition-all duration-300"
              >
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
