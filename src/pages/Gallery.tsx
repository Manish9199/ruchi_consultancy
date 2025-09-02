import { useState } from 'react';
import { Users, Award, Building, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/navigation/Header';
import Footer from '@/components/sections/Footer';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', name: 'All', icon: Building },
    { id: 'events', name: 'Company Events', icon: Calendar },
    { id: 'awards', name: 'Awards & Recognition', icon: Award },
    { id: 'team', name: 'Our Team', icon: Users },
    { id: 'office', name: 'Office Spaces', icon: Building }
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Annual Excellence Awards 2023",
      category: "awards",
      description: "Celebrating outstanding achievements in talent acquisition and client satisfaction.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
      date: "December 2023"
    },
    {
      id: 2,
      title: "Team Building Retreat",
      category: "events", 
      description: "Annual team building retreat in Goa, fostering collaboration and innovation.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
      date: "November 2023"
    },
    {
      id: 3,
      title: "Modern Office Workspace",
      category: "office",
      description: "Our contemporary office space designed for productivity and collaboration.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      date: "2023"
    },
    {
      id: 4,
      title: "Leadership Team Meeting",
      category: "team",
      description: "Strategic planning session with our senior leadership team.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=600&fit=crop",
      date: "October 2023"
    },
    {
      id: 5,
      title: "Client Appreciation Event",
      category: "events",
      description: "Celebrating successful partnerships with our valued clients.",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop",
      date: "September 2023"
    },
    {
      id: 6,
      title: "Industry Recognition Award",
      category: "awards",
      description: "Recognized as 'Best HR Consultancy' by Indian Staffing Federation.",
      image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&h=600&fit=crop",
      date: "August 2023"
    },
    {
      id: 7,
      title: "New Recruits Onboarding",
      category: "team",
      description: "Welcoming new team members to the Ruchi Consultancy family.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop",
      date: "July 2023"
    },
    {
      id: 8,
      title: "Conference Room",
      category: "office",
      description: "State-of-the-art conference facilities for client meetings and presentations.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
      date: "2023"
    },
    {
      id: 9,
      title: "Skills Development Workshop",
      category: "events",
      description: "Professional development workshop for continuous learning and growth.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop",
      date: "June 2023"
    },
    {
      id: 10,
      title: "Founder's Vision Award",
      category: "awards",
      description: "Special recognition for innovative HR solutions and industry leadership.",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
      date: "May 2023"
    },
    {
      id: 11,
      title: "Collaborative Work Area",
      category: "office",
      description: "Open workspace promoting creativity and team collaboration.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop",
      date: "2023"
    },
    {
      id: 12,
      title: "Annual Company Picnic",
      category: "events",
      description: "Fun-filled family day celebrating our work-life balance culture.",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=600&fit=crop",
      date: "April 2023"
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (item) => {
    setSelectedImage(item);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredItems.length;
    } else {
      newIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(filteredItems[newIndex]);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1)_0%,transparent_50%)]" />
          </div>
          
          <div className="section-container relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
                Our <span className="text-gradient-gold">Journey</span> in Pictures
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed">
                Celebrating milestones, achievements, and memorable moments at Ruchi Consultancy
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-12 bg-background border-b border-border">
          <div className="section-container">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    className={`${
                      selectedCategory === category.id 
                        ? "hero-button" 
                        : "hover:bg-accent hover:text-accent-foreground"
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {category.name}
                  </Button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20 bg-muted/30">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <div 
                  key={item.id}
                  className="service-card overflow-hidden cursor-pointer group"
                  onClick={() => openLightbox(item)}
                >
                  <div className="aspect-square overflow-hidden rounded-lg mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">
                        {categories.find(c => c.id === item.category)?.name}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    
                    <h3 className="font-bold text-sm leading-tight group-hover:text-gold transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <Building className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No images found</h3>
                <p className="text-muted-foreground mb-6">
                  Try selecting a different category to view more images.
                </p>
                <Button onClick={() => setSelectedCategory('all')}>
                  View All Images
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Statistics */}
        <section className="py-16 bg-background">
          <div className="section-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground text-sm">Events Organized</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">25+</div>
                <div className="text-muted-foreground text-sm">Awards Received</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100+</div>
                <div className="text-muted-foreground text-sm">Team Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground text-sm">Office Locations</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="section-container text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Want to Be Part of <span className="text-gradient-gold">Our Story?</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join our growing team and create memorable moments while building successful careers together.
            </p>
            <Button 
              className="hero-button"
              onClick={() => {
                window.location.href = '/careers';
              }}
            >
              Explore Career Opportunities
            </Button>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-full">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={closeLightbox}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={() => navigateImage('prev')}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={() => navigateImage('next')}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Image */}
            <div className="relative">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {categories.find(c => c.id === selectedImage.category)?.name}
                  </Badge>
                  <span className="text-xs text-white/70">{selectedImage.date}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{selectedImage.title}</h3>
                <p className="text-white/80 text-sm">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;