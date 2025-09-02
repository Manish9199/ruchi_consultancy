import { useState } from 'react';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

const services = [
  { name: 'Talent Acquisition', href: '/services/talent-acquisition' },
  { name: 'Executive Search', href: '/services/executive-search' },
  { name: 'Campus Recruitment', href: '/services/campus-recruitment' },
  { name: 'HR Consulting', href: '/services/hr-consulting' },
  { name: 'Training And Development', href: '/services/training-development' },
];

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'Industries', href: '/industries' },
  { name: 'Careers', href: '/careers' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      {/* Top Contact Bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="section-container flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone className="h-3 w-3" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span>info@ruchiconsultancy.com</span>
            </div>
          </div>
          <div className="hidden md:block text-gold font-medium">
            Premier HR Solutions Since 2010
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="section-container flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-primary">
            Ruchi <span className="text-gradient-gold">Consultancy</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {navigation.map((item) => (
              <NavigationMenuItem key={item.name}>
                {item.hasDropdown ? (
                  <>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-accent hover:text-accent-foreground">
                      {item.name}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid gap-3 p-6 w-[400px]">
                        <div className="row-span-3">
                          <NavigationMenuLink asChild>
                            <a
                              className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-gold p-6 no-underline outline-none focus:shadow-md"
                              href="/services"
                            >
                              <div className="mb-2 mt-4 text-lg font-medium text-primary">
                                Our Services
                              </div>
                              <p className="text-sm leading-tight text-primary/80">
                                Comprehensive HR solutions tailored for your business success
                              </p>
                            </a>
                          </NavigationMenuLink>
                        </div>
                        <div className="grid gap-1">
                          {services.map((service) => (
                            <NavigationMenuLink key={service.name} asChild>
                              <a
                                href={service.href}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                              >
                                <div className="text-sm font-medium leading-none">
                                  {service.name}
                                </div>
                              </a>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    href={item.href}
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                  >
                    {item.name}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button 
            className="hero-button"
            onClick={() => {
              document.getElementById('get-started-form')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="lg:hidden" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[320px] sm:w-[400px] bg-surface/98 backdrop-blur-xl border-l border-border/50">
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between py-4 border-b border-border/30">
                <h2 className="text-xl font-bold text-primary">
                  Ruchi <span className="text-gradient-gold">Consultancy</span>
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-1 py-6 flex-1">
                {navigation.map((item) => (
                  <div key={item.name} className="space-y-1">
                    {item.hasDropdown ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 transition-colors">
                          <a
                            href={item.href}
                            className="text-base font-medium text-primary flex-1"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.name}
                          </a>
                          <ChevronDown className="h-4 w-4 text-gold" />
                        </div>
                        <div className="ml-4 space-y-1 border-l-2 border-gold/20 pl-4">
                          {services.map((service) => (
                            <a
                              key={service.name}
                              href={service.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block p-2 text-sm text-muted-foreground hover:text-primary hover:bg-accent/30 rounded-md transition-colors"
                            >
                              {service.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block p-3 text-base font-medium text-primary hover:bg-accent/50 rounded-lg transition-colors"
                      >
                        {item.name}
                      </a>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA & Contact */}
              <div className="space-y-4 pt-6 border-t border-border/30">
                <Button 
                  className="hero-button w-full" 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    // Will scroll to contact form
                    document.getElementById('get-started-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get Started
                </Button>

                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center space-x-3 p-2 rounded-lg bg-accent/30">
                    <Phone className="h-4 w-4 text-gold flex-shrink-0" />
                    <span className="text-primary">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 rounded-lg bg-accent/30">
                    <Mail className="h-4 w-4 text-gold flex-shrink-0" />
                    <span className="text-primary">info@ruchiconsultancy.com</span>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}