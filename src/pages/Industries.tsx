import { Building, Factory, Heart, Code, TrendingUp, Gavel, GraduationCap, Car, Plane, ShoppingBag, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/navigation/Header';
import Footer from '@/components/sections/Footer';

const Industries = () => {
  const industries = [
    {
      icon: Code,
      name: "Information Technology",
      description: "Software development, cybersecurity, data analytics, cloud computing, and digital transformation specialists.",
      roles: ["Software Engineers", "Data Scientists", "DevOps Engineers", "Product Managers", "UI/UX Designers"],
      color: "bg-blue-50 border-blue-200 hover:bg-blue-100"
    },
    {
      icon: Heart,
      name: "Healthcare & Pharmaceuticals", 
      description: "Medical professionals, pharmaceutical research, healthcare administration, and medical device specialists.",
      roles: ["Doctors", "Nurses", "Pharmaceutical Scientists", "Healthcare Administrators", "Medical Researchers"],
      color: "bg-red-50 border-red-200 hover:bg-red-100"
    },
    {
      icon: TrendingUp,
      name: "Banking & Financial Services",
      description: "Investment banking, retail banking, insurance, fintech, and financial advisory services.",
      roles: ["Investment Analysts", "Risk Managers", "Financial Advisors", "Compliance Officers", "Fintech Developers"],
      color: "bg-green-50 border-green-200 hover:bg-green-100"
    },
    {
      icon: Factory,
      name: "Manufacturing & Engineering",
      description: "Production management, quality control, industrial engineering, and supply chain optimization.",
      roles: ["Production Managers", "Quality Engineers", "Supply Chain Analysts", "Industrial Engineers", "Operations Directors"],
      color: "bg-orange-50 border-orange-200 hover:bg-orange-100"
    },
    {
      icon: ShoppingBag,
      name: "Retail & E-commerce",
      description: "Sales management, digital marketing, customer experience, inventory management, and retail operations.",
      roles: ["Store Managers", "Digital Marketers", "Customer Success Managers", "Inventory Analysts", "E-commerce Specialists"],
      color: "bg-purple-50 border-purple-200 hover:bg-purple-100"
    },
    {
      icon: GraduationCap,
      name: "Education & Training",
      description: "Academic institutions, corporate training, e-learning, educational technology, and curriculum development.",
      roles: ["Teachers", "Training Managers", "Curriculum Developers", "Academic Administrators", "EdTech Specialists"],
      color: "bg-indigo-50 border-indigo-200 hover:bg-indigo-100"
    },
    {
      icon: Car,
      name: "Automotive & Transportation",
      description: "Vehicle manufacturing, logistics, supply chain, automotive technology, and transportation services.",
      roles: ["Automotive Engineers", "Logistics Coordinators", "Fleet Managers", "Transportation Analysts", "Safety Officers"],
      color: "bg-gray-50 border-gray-200 hover:bg-gray-100"
    },
    {
      icon: Building,
      name: "Real Estate & Construction",
      description: "Property development, construction management, real estate sales, project planning, and facility management.",
      roles: ["Project Managers", "Real Estate Agents", "Construction Engineers", "Facility Managers", "Property Developers"],
      color: "bg-yellow-50 border-yellow-200 hover:bg-yellow-100"
    },
    {
      icon: Gavel,
      name: "Legal & Compliance",
      description: "Corporate law, compliance management, legal advisory, regulatory affairs, and risk management.",
      roles: ["Corporate Lawyers", "Compliance Officers", "Legal Advisors", "Risk Analysts", "Regulatory Specialists"],
      color: "bg-cyan-50 border-cyan-200 hover:bg-cyan-100"
    },
    {
      icon: Plane,
      name: "Hospitality & Tourism",
      description: "Hotel management, travel services, event planning, customer service, and tourism operations.",
      roles: ["Hotel Managers", "Travel Consultants", "Event Planners", "Customer Service Representatives", "Tourism Guides"],
      color: "bg-pink-50 border-pink-200 hover:bg-pink-100"
    }
  ];

  const stats = [
    { number: "10+", label: "Industry Verticals" },
    { number: "500+", label: "Successful Placements" },
    { number: "50+", label: "Partner Companies" },
    { number: "98%", label: "Client Satisfaction" }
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
                Industries We <span className="text-gradient-gold">Serve</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed">
                Specialized recruitment solutions across diverse sectors, connecting the right talent with the right opportunities
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-background">
          <div className="section-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="py-20 bg-muted/30">
          <div className="section-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise Across Industries</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We understand the unique challenges and requirements of each industry, delivering tailored recruitment solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((industry, index) => (
                <div key={index} className={`service-card group ${industry.color}`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-white shadow-sm">
                      <industry.icon className="h-8 w-8 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{industry.name}</h3>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{industry.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-primary text-sm">Key Roles:</h4>
                    <div className="flex flex-wrap gap-2">
                      {industry.roles.slice(0, 3).map((role, roleIndex) => (
                        <span key={roleIndex} className="text-xs px-2 py-1 bg-white/80 rounded-md text-muted-foreground">
                          {role}
                        </span>
                      ))}
                      {industry.roles.length > 3 && (
                        <span className="text-xs px-2 py-1 bg-gold/20 rounded-md text-gold font-medium">
                          +{industry.roles.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/50">
                    <Button 
                      variant="ghost" 
                      className="w-full text-primary hover:text-gold hover:bg-white/50 group-hover:translate-x-1 transition-all"
                      onClick={() => {
                        window.location.href = '/contact';
                      }}
                    >
                      Explore Opportunities
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Help Section */}
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Industry-Specific <span className="text-gradient-gold">Expertise</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our deep understanding of industry dynamics, trends, and requirements enables us to deliver 
                  precise recruitment solutions that match your specific needs.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Users className="h-6 w-6 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Specialized Recruiters</h3>
                      <p className="text-sm text-muted-foreground">Industry-focused recruitment teams with deep sector knowledge</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-6 w-6 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Market Insights</h3>
                      <p className="text-sm text-muted-foreground">Latest industry trends and salary benchmarks for informed decisions</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Building className="h-6 w-6 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Company Culture Fit</h3>
                      <p className="text-sm text-muted-foreground">Ensuring candidates align with your organization's values and culture</p>
                    </div>
                  </div>
                </div>

                <Button 
                  className="hero-button"
                  onClick={() => {
                    window.location.href = '/contact';
                  }}
                >
                  Discuss Your Industry Needs
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="service-card text-center">
                  <Code className="h-12 w-12 text-gold mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Tech Talent</h3>
                  <p className="text-sm text-muted-foreground">Cutting-edge technology professionals</p>
                </div>
                
                <div className="service-card text-center">
                  <Heart className="h-12 w-12 text-gold mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Healthcare Heroes</h3>
                  <p className="text-sm text-muted-foreground">Dedicated medical professionals</p>
                </div>
                
                <div className="service-card text-center">
                  <TrendingUp className="h-12 w-12 text-gold mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Finance Experts</h3>
                  <p className="text-sm text-muted-foreground">Strategic financial leaders</p>
                </div>
                
                <div className="service-card text-center">
                  <Factory className="h-12 w-12 text-gold mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Industry Leaders</h3>
                  <p className="text-sm text-muted-foreground">Manufacturing and operations excellence</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="section-container text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Don't See Your Industry? <span className="text-gradient-gold">We've Got You Covered</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Our diverse expertise and adaptive approach mean we can serve industries beyond those listed. 
              Let's discuss your unique requirements.
            </p>
            <Button 
              className="hero-button"
              onClick={() => {
                window.location.href = '/contact';
              }}
            >
              Contact Our Industry Experts
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Industries;