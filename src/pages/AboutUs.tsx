import { Award, Users, Target, Clock, CheckCircle2, Heart, Globe, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/navigation/Header';
import Footer from '@/components/sections/Footer';

const AboutUs = () => {
  const values = [
    {
      icon: Heart,
      title: "Integrity",
      description: "We maintain the highest standards of honesty and transparency in all our interactions."
    },
    {
      icon: Users,
      title: "Excellence",
      description: "We strive for exceptional results and continuous improvement in every service we provide."
    },
    {
      icon: Handshake,
      title: "Partnership",
      description: "We build long-term relationships based on trust, reliability, and mutual success."
    },
    {
      icon: Globe,
      title: "Innovation",
      description: "We embrace modern approaches and technologies to deliver cutting-edge HR solutions."
    }
  ];

  const achievements = [
    { number: "500+", label: "Successful Placements", icon: Users },
    { number: "50+", label: "Happy Clients", icon: Handshake },
    { number: "98%", label: "Success Rate", icon: Target },
    { number: "10+", label: "Years Experience", icon: Clock }
  ];

  const timeline = [
    {
      year: "2010",
      title: "Company Founded",
      description: "Ruchi Consultancy was established with a vision to revolutionize HR services in India."
    },
    {
      year: "2015",
      title: "Service Expansion", 
      description: "Expanded services to include executive search and specialized industry recruitment."
    },
    {
      year: "2018",
      title: "Digital Transformation",
      description: "Implemented advanced technology platforms for better candidate matching and client service."
    },
    {
      year: "2020",
      title: "National Presence",
      description: "Established operations across major Indian cities with a network of industry experts."
    },
    {
      year: "2024",
      title: "Innovation Leader",
      description: "Recognized as a leading HR consultancy with cutting-edge solutions and exceptional results."
    }
  ];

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
                About <span className="text-gradient-gold">Ruchi Consultancy</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed">
                Transforming careers and businesses through exceptional HR solutions since 2010
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="service-card">
                  <Target className="h-12 w-12 text-gold mb-4" />
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To bridge the gap between exceptional talent and outstanding opportunities, 
                    creating lasting partnerships that drive success for both candidates and employers. 
                    We are committed to delivering personalized, efficient, and innovative HR solutions.
                  </p>
                </div>
                
                <div className="service-card">
                  <Award className="h-12 w-12 text-gold mb-4" />
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be India's most trusted and innovative HR consultancy, recognized for our 
                    commitment to excellence, integrity, and transformative impact on careers and 
                    organizations across industries.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="service-card text-center">
                    <achievement.icon className="h-8 w-8 text-gold mx-auto mb-3" />
                    <div className="text-3xl font-bold text-primary mb-1">{achievement.number}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Timeline */}
        <section className="py-20 bg-muted/30">
          <div className="section-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A decade-long commitment to excellence in human resources
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/30 transform md:-translate-x-px"></div>
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gold rounded-full border-4 border-background transform -translate-x-2 md:-translate-x-2"></div>
                    
                    <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <div className="service-card">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl font-bold text-gold">{item.year}</span>
                          <CheckCircle2 className="h-5 w-5 text-gold" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="service-card text-center group">
                  <value.icon className="h-12 w-12 text-gold mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="section-container text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Transform Your <span className="text-gradient-gold">Career or Business?</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join the hundreds of successful partnerships we've built. Let's create your success story together.
            </p>
            <Button 
              className="hero-button"
              onClick={() => {
                window.location.href = '/contact';
              }}
            >
              Get Started Today
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;