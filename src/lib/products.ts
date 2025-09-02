// Centralized product data for all categories
import ferrariImage from '@/assets/collector1.jpg';
import lamboImage from '@/assets/collector/collector2.jpg';
import mclarenImage from '@/assets/collector/collector3.jpg';
import set4 from '@/assets/set/set4.jpg';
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
import set1 from '@/assets/set/set1.jpg';
import set2 from '@/assets/set/set2.jpg';
import set3 from '@/assets/set/set3.jpg';
import set5 from '@/assets/set/set5.jpg';
import set6 from '@/assets/set/set6.jpg';
import collector4 from '@/assets/collector/collector4.png';
import collector5 from '@/assets/collector/collector5.png';
import collector6 from '@/assets/collector/collector6.png';
import collector9 from '@/assets/collector/collector9.png';
import collector10 from '@/assets/collector/collector10.png';
import collector11 from '@/assets/collector/collector11.png';
import collector12 from '@/assets/collector/collector12.png';
import collector13 from '@/assets/collector/collector13.png';

export const products = [
  // ProductGrid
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
      },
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
    },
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
    },
    {
      id: 401,
      name: 'Ultimate Speedway Track Set',
      price: 89.99,
      originalPrice: 99.99,
      image: set1,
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
      image: set2,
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
      image: set3,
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
      image: set4,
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
      image: set5,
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
      image: set6,
      rating: 4.9,
      reviewCount: 312,
      isLimited: false,
      isNew: true,
      category: 'Tracks & Playsets'
    }
  // ... (add all other products from all pages here, following the same structure)
];
