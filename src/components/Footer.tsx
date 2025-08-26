import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const footerLinks = {
    'Shop': [
      'New Arrivals',
      'Limited Edition',
      'Classic Cars',
      'Tracks & Sets',
      'Gift Cards'
    ],
    'Support': [
      'Help Center',
      'Track Order',
      'Returns & Refunds',
      'Shipping Info',
      'Size Guide'
    ],
    'Company': [
      'About Us',
      'Careers',
      'Press',
      'Investor Relations',
      'Sustainability'
    ],
    'Legal': [
      'Privacy Policy',
      'Terms of Service',
      'Cookie Policy',
      'Accessibility',
      'Site Map'
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-2xl font-racing font-bold text-gradient">
                WHEELIE
              </div>
              <div className="text-sm font-medium text-muted-foreground">STORE</div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The ultimate destination for Hot Wheels collectors and racing enthusiasts. 
              Discover rare finds and build your dream collection.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>1-800-HOTWHEEL</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>support@wheeliestore.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Racing District, Speed City</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-racing font-bold text-foreground mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media & Newsletter */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-border">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <span className="text-sm font-medium text-muted-foreground">Follow the Race:</span>
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <Button
                key={label}
                variant="ghost"
                size="sm"
                className="h-9 w-9 p-0 hover:text-primary"
                asChild
              >
                <a href={href} aria-label={label}>
                  <Icon className="h-4 w-4" />
                </a>
              </Button>
            ))}
          </div>

          <div className="text-sm text-muted-foreground">
            Download our mobile app for exclusive deals
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <div>
            © 2024 Wheelie Store. All rights reserved. Hot Wheels is a trademark of Mattel, Inc.
          </div>
          <div className="flex items-center gap-6 mt-2 md:mt-0">
            <span>Secure payments</span>
            <span>Fast shipping</span>
            <span>24/7 support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;