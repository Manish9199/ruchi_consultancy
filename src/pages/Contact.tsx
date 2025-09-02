import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Briefcase, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/navigation/Header';
import Footer from '@/components/sections/Footer';

const Contact = () => {
  const [formType, setFormType] = useState('general');
  const { toast } = useToast();

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 98765 43210", "+91 87654 32109"],
      description: "Call us during business hours"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@ruchiconsultancy.com", "careers@ruchiconsultancy.com"],
      description: "Send us an email anytime"
    },
    {
      icon: MapPin,
      title: "Address", 
      details: ["123 Business District", "Mumbai, Maharashtra 400001"],
      description: "Visit our office"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM"],
      description: "We're here to help"
    }
  ];

  const offices = [
    {
      city: "Mumbai",
      address: "123 Business District, Bandra Kurla Complex",
      phone: "+91 98765 43210",
      email: "mumbai@ruchiconsultancy.com"
    },
    {
      city: "Delhi",
      address: "456 Corporate Center, Connaught Place",
      phone: "+91 98765 43211",
      email: "delhi@ruchiconsultancy.com"
    },
    {
      city: "Bangalore",
      address: "789 Tech Hub, Koramangala",
      phone: "+91 98765 43212",
      email: "bangalore@ruchiconsultancy.com"
    },
    {
      city: "Pune",
      address: "321 Innovation Center, Hinjewadi",
      phone: "+91 98765 43213",
      email: "pune@ruchiconsultancy.com"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });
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
                Get In <span className="text-gradient-gold">Touch</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed">
                Ready to transform your career or find the perfect talent? Let's start the conversation.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="service-card text-center">
                    <Icon className="h-12 w-12 text-gold mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                    <div className="space-y-1 mb-2">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted-foreground text-sm">{detail}</p>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">{info.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Main Contact Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Let's Connect</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Whether you're looking for your next career opportunity or need to hire top talent, 
                    we're here to help. Choose the type of inquiry that best describes your needs.
                  </p>
                </div>

                {/* Form Type Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button
                    variant={formType === 'general' ? 'default' : 'outline'}
                    className={formType === 'general' ? 'hero-button' : ''}
                    onClick={() => setFormType('general')}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    General Inquiry
                  </Button>
                  <Button
                    variant={formType === 'jobseeker' ? 'default' : 'outline'}
                    className={formType === 'jobseeker' ? 'hero-button' : ''}
                    onClick={() => setFormType('jobseeker')}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Job Seeker
                  </Button>
                  <Button
                    variant={formType === 'employer' ? 'default' : 'outline'}
                    className={formType === 'employer' ? 'hero-button' : ''}
                    onClick={() => setFormType('employer')}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    Employer
                  </Button>
                </div>

                {/* Why Choose Us */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Why Choose Ruchi Consultancy?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-semibold text-sm">Personalized Approach</h4>
                        <p className="text-xs text-muted-foreground">Tailored solutions for your unique requirements</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-semibold text-sm">Industry Expertise</h4>
                        <p className="text-xs text-muted-foreground">Deep knowledge across multiple sectors</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-semibold text-sm">Proven Track Record</h4>
                        <p className="text-xs text-muted-foreground">500+ successful placements and growing</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <Card className="service-card" id="get-started-form">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {formType === 'general' && <MessageSquare className="h-5 w-5 text-gold" />}
                    {formType === 'jobseeker' && <Users className="h-5 w-5 text-gold" />}
                    {formType === 'employer' && <Briefcase className="h-5 w-5 text-gold" />}
                    {formType === 'general' && 'General Inquiry'}
                    {formType === 'jobseeker' && 'Job Seeker Registration'}
                    {formType === 'employer' && 'Employer Request'}
                  </CardTitle>
                  <CardDescription>
                    {formType === 'general' && 'Send us a message and we\'ll respond promptly'}
                    {formType === 'jobseeker' && 'Tell us about your career goals and we\'ll help you find opportunities'}
                    {formType === 'employer' && 'Describe your hiring needs and we\'ll find the right candidates'}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name*</label>
                        <Input placeholder="Your full name" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email*</label>
                        <Input type="email" placeholder="your.email@example.com" required />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone*</label>
                        <Input placeholder="+91 98765 43210" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Company/Current Role</label>
                        <Input placeholder={formType === 'employer' ? 'Company name' : 'Current position'} />
                      </div>
                    </div>

                    {formType === 'jobseeker' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Experience Level</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select experience" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                              <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                              <SelectItem value="senior">Senior Level (6-10 years)</SelectItem>
                              <SelectItem value="executive">Executive (10+ years)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Preferred Location</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select location" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mumbai">Mumbai</SelectItem>
                              <SelectItem value="delhi">Delhi</SelectItem>
                              <SelectItem value="bangalore">Bangalore</SelectItem>
                              <SelectItem value="pune">Pune</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {formType === 'employer' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Industry</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select industry" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="technology">Technology</SelectItem>
                              <SelectItem value="finance">Finance</SelectItem>
                              <SelectItem value="healthcare">Healthcare</SelectItem>
                              <SelectItem value="manufacturing">Manufacturing</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Urgency</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select urgency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="immediate">Immediate (1-2 weeks)</SelectItem>
                              <SelectItem value="soon">Soon (1 month)</SelectItem>
                              <SelectItem value="flexible">Flexible (2-3 months)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {formType === 'jobseeker' && 'Career Goals & Preferences'}
                        {formType === 'employer' && 'Job Requirements & Details'}
                        {formType === 'general' && 'Message'}
                        *
                      </label>
                      <Textarea 
                        placeholder={
                          formType === 'jobseeker' 
                            ? 'Tell us about your career aspirations, preferred roles, salary expectations...'
                            : formType === 'employer'
                            ? 'Describe the position, required skills, experience level, budget...'
                            : 'How can we help you?'
                        }
                        className="min-h-[120px]"
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="hero-button w-full">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-20 bg-muted/30">
          <div className="section-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Locations</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Multiple offices across India to serve you better
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {offices.map((office, index) => (
                <div key={index} className="service-card text-center">
                  <MapPin className="h-8 w-8 text-gold mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">{office.city}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>{office.address}</p>
                    <p className="font-medium text-primary">{office.phone}</p>
                    <p className="text-xs">{office.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Quick answers to common questions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="service-card">
                  <h3 className="font-bold mb-2">How quickly can you fill a position?</h3>
                  <p className="text-sm text-muted-foreground">
                    Depending on the role complexity, we typically present qualified candidates within 1-2 weeks 
                    and complete placements within 3-4 weeks.
                  </p>
                </div>
                
                <div className="service-card">
                  <h3 className="font-bold mb-2">Do you charge job seekers?</h3>
                  <p className="text-sm text-muted-foreground">
                    No, our services are completely free for job seekers. We are paid by employers 
                    only upon successful placements.
                  </p>
                </div>
                
                <div className="service-card">
                  <h3 className="font-bold mb-2">What industries do you specialize in?</h3>
                  <p className="text-sm text-muted-foreground">
                    We have expertise across IT, Finance, Healthcare, Manufacturing, and many other sectors. 
                    Our specialized teams understand each industry's unique requirements.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="service-card">
                  <h3 className="font-bold mb-2">What's your success rate?</h3>
                  <p className="text-sm text-muted-foreground">
                    We maintain a 98% success rate with over 500 successful placements. 
                    Our thorough screening process ensures quality matches.
                  </p>
                </div>
                
                <div className="service-card">
                  <h3 className="font-bold mb-2">Do you provide replacement guarantee?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, we offer a 90-day replacement guarantee for all permanent placements 
                    to ensure complete satisfaction.
                  </p>
                </div>
                
                <div className="service-card">
                  <h3 className="font-bold mb-2">How do you ensure confidentiality?</h3>
                  <p className="text-sm text-muted-foreground">
                    We maintain strict confidentiality protocols and only share information 
                    with explicit consent from both parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="section-container text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Get <span className="text-gradient-gold">Started?</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Take the next step towards your career goals or finding the perfect talent. 
              We're here to make it happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="hero-button"
                onClick={() => {
                  document.getElementById('get-started-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Start the Conversation
              </Button>
              <Button 
                variant="outline"
                className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => {
                  window.location.href = 'tel:+919876543210';
                }}
              >
                Call Us Now
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;