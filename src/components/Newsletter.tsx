import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      toast({
        title: "Successfully subscribed!",
        description: "Welcome to the Wheelie Store racing community.",
      });
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-16 bg-gradient-speed">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          {/* Icon */}
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-background/10 backdrop-blur rounded-full">
              <Mail className="h-8 w-8 text-background" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-racing font-bold text-background mb-4">
            Join the Racing Community
          </h2>
          <p className="text-lg text-background/90 mb-8">
            Get exclusive access to limited editions, early releases, and racing tips delivered to your inbox.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-background/10 backdrop-blur border-background/20 text-background placeholder:text-background/70 focus:border-background/40"
                required
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="bg-background text-primary hover:bg-background/90 h-12 px-8 font-semibold"
              disabled={isSubscribed}
            >
              {isSubscribed ? (
                <>
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Subscribed!
                </>
              ) : (
                'Subscribe'
              )}
            </Button>
          </form>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-background/90">
            <div>
              <div className="text-2xl font-bold font-racing mb-2">Early Access</div>
              <div className="text-sm">First to know about new releases</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-racing mb-2">Exclusive Deals</div>
              <div className="text-sm">Member-only discounts and offers</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-racing mb-2">Racing Tips</div>
              <div className="text-sm">Expert collecting and racing advice</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;