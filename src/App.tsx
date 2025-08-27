import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Account from "./pages/Account";
import Cart from "./pages/Cart";
import ClassicCars from "./pages/ClassicCars";
import NewArrivals from "./pages/NewArrivals";
import LimitedEdition from "./pages/LimitedEdition";
import TracksPlaysets from "./pages/TracksPlaysets";
import CollectorsEdition from "./pages/CollectorsEdition";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/account" element={<Account />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/classic-cars" element={<ClassicCars />} />
              <Route path="/new-arrivals" element={<NewArrivals />} />
              <Route path="/limited-edition" element={<LimitedEdition />} />
              <Route path="/tracks-playsets" element={<TracksPlaysets />} />
              <Route path="/collectors-edition" element={<CollectorsEdition />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
