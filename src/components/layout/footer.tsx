import Link from 'next/link';
import { Rocket, Linkedin, Twitter, Facebook, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground" id="footer">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Rocket className="h-7 w-7 text-primary" />
              <span className="font-headline text-xl font-bold">Innovate ME</span>
            </Link>
            <p className="text-sm max-w-sm">
              Driving innovation in Jordan and the Middle East with cutting-edge technology and consulting services.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="#portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="#blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm mb-2">Stay updated with our latest news.</p>
            <form className="flex">
              <Input type="email" placeholder="Your email" className="rounded-r-none focus-visible:ring-primary" />
              <Button type="submit" size="icon" className="rounded-l-none">
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-muted-foreground/20 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Innovate Middle East. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
