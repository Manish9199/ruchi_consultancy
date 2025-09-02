import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const services = [
  { name: 'Talent Acquisition', href: '/services/talent-acquisition' },
  { name: 'Executive Search', href: '/services/executive-search' },
  { name: 'Campus Recruitment', href: '/services/campus-recruitment' },
  { name: 'HR Consulting', href: '/services/hr-consulting' },
  { name: 'Training & Development', href: '/services/training-development' },
];

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Industries', href: '/industries' },
  { name: 'Careers', href: '/careers' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Ruchi <span className="text-gold">Consultancy</span>
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Premier HR consultancy specializing in talent acquisition, executive search, 
                and comprehensive HR solutions since 2010.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold hover:bg-gold hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-primary-foreground/80 hover:text-gold transition-colors hover:translate-x-1 transform duration-200 inline-block"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-gold transition-colors hover:translate-x-1 transform duration-200 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-primary-foreground/80 text-sm">
                  123 Business District<br />
                  Corporate Plaza, Floor 15<br />
                  Mumbai, Maharashtra 400001
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gold flex-shrink-0" />
                <div className="text-primary-foreground/80 text-sm">
                  <div>+91 98765 43210</div>
                  <div>+91 87654 32109</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gold flex-shrink-0" />
                <div className="text-primary-foreground/80 text-sm">
                  <div>info@ruchiconsultancy.com</div>
                  <div>careers@ruchiconsultancy.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-primary-foreground/10">
        <div className="section-container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-gold mb-2">Stay Updated</h4>
              <p className="text-primary-foreground/80 text-sm">
                Subscribe to our newsletter for the latest HR insights and job opportunities.
              </p>
            </div>
            <div className="flex space-x-2 w-full md:w-auto max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold"
              />
              <button className="px-6 py-2 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-dark transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-sm text-primary-foreground/60">
            <div>
              © 2024 Ruchi Consultancy. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a href="/privacy" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
              <a href="/sitemap" className="hover:text-gold transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}