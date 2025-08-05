import { Link } from "react-router-dom";
import { Building, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-background border-t">
      <div className="container px-4 py-12 mx-auto max-w-screen-2xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building className="h-6 w-6" />
              <span className="font-bold text-lg">PropertyHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted partner in finding the perfect property. We make buying, selling, and renting properties simple and transparent.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4" />
                <span>contact@propertyhub.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>123 Property Street, City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Properties */}
          <div className="space-y-4">
            <h3 className="font-semibold">Properties</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/search" className="text-muted-foreground hover:text-foreground transition-colors">Search Properties</Link></li>
              <li><Link to="/add-property" className="text-muted-foreground hover:text-foreground transition-colors">Add Property</Link></li>
              <li><Link to="/book-visit" className="text-muted-foreground hover:text-foreground transition-colors">Book Visit</Link></li>
              <li><Link to="/mobile-apps" className="text-muted-foreground hover:text-foreground transition-colors">Mobile Apps</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/our-services" className="text-muted-foreground hover:text-foreground transition-colors">Our Services</Link></li>
              <li><Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><Link to="/agent" className="text-muted-foreground hover:text-foreground transition-colors">Agent Services</Link></li>
              <li><Link to="/owner" className="text-muted-foreground hover:text-foreground transition-colors">Owner Services</Link></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="text-muted-foreground hover:text-foreground transition-colors">Careers</Link></li>
              <li><Link to="/testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 gap-8 mt-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/request-info" className="text-muted-foreground hover:text-foreground transition-colors">Request Info</Link></li>
              <li><Link to="/feedback" className="text-muted-foreground hover:text-foreground transition-colors">Feedback</Link></li>
              <li><Link to="/report-problem" className="text-muted-foreground hover:text-foreground transition-colors">Report Problem</Link></li>
              <li><Link to="/safety-guide" className="text-muted-foreground hover:text-foreground transition-colors">Safety Guide</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/summons-notices" className="text-muted-foreground hover:text-foreground transition-colors">Summons/Notices</Link></li>
              <li><Link to="/grievances" className="text-muted-foreground hover:text-foreground transition-colors">Grievances</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest property updates and market insights.
            </p>
            <div className="flex space-x-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1"
              />
              <Button type="submit">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between pt-8 mt-8 border-t md:flex-row">
          <div className="text-sm text-muted-foreground">
            © 2024 PropertyHub. All rights reserved.
          </div>
          
          {/* Social Links */}
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;