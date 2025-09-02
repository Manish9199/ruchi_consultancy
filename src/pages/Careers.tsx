import { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, Users, Briefcase, Upload, Send, CheckCircle2, ArrowRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/navigation/Header';
import Footer from '@/components/sections/Footer';

const Careers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const { toast } = useToast();

  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "Tech Innovations Pvt Ltd",
      location: "Bangalore",
      type: "Full-time",
      salary: "₹12-18 LPA",
      experience: "5-8 years",
      category: "Technology",
      skills: ["React", "Node.js", "MongoDB", "AWS"],
      description: "Join our dynamic team to build next-generation software solutions. Work with cutting-edge technologies and collaborate with talented professionals.",
      requirements: [
        "Bachelor's degree in Computer Science or related field",
        "5+ years of experience in software development",
        "Strong proficiency in React, Node.js, and cloud technologies",
        "Experience with agile development methodologies"
      ],
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Marketing Manager",
      company: "Global Brands Inc",
      location: "Mumbai",
      type: "Full-time", 
      salary: "₹8-12 LPA",
      experience: "3-5 years",
      category: "Marketing",
      skills: ["Digital Marketing", "SEO", "Content Strategy", "Analytics"],
      description: "Lead marketing campaigns and drive brand growth in competitive markets. Perfect opportunity for creative marketing professionals.",
      requirements: [
        "MBA in Marketing or equivalent experience",
        "3+ years in digital marketing and brand management",
        "Strong analytical and creative thinking skills",
        "Experience with marketing automation tools"
      ],
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "Financial Analyst",
      company: "Investment Solutions Ltd",
      location: "Delhi",
      type: "Full-time",
      salary: "₹6-10 LPA",
      experience: "2-4 years",
      category: "Finance",
      skills: ["Financial Modeling", "Excel", "SQL", "Risk Analysis"],
      description: "Analyze financial data and provide insights for strategic decision-making. Join our growing finance team.",
      requirements: [
        "CA/CFA/MBA Finance preferred",
        "2+ years in financial analysis or investment banking",
        "Advanced Excel and financial modeling skills",
        "Strong attention to detail and analytical mindset"
      ],
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "HR Business Partner",
      company: "Corporate Services Group",
      location: "Pune",
      type: "Full-time",
      salary: "₹7-11 LPA",
      experience: "4-6 years",
      category: "Human Resources",
      skills: ["HR Operations", "Employee Relations", "Talent Management", "HRIS"],
      description: "Partner with business leaders to drive HR strategy and employee engagement initiatives.",
      requirements: [
        "Master's degree in HR or related field",
        "4+ years in HR business partnering role",
        "Strong communication and relationship building skills",
        "Experience with HR analytics and HRIS systems"
      ],
      posted: "5 days ago"
    },
    {
      id: 5,
      title: "Data Scientist",
      company: "Analytics Pro Solutions",
      location: "Hyderabad",
      type: "Full-time",
      salary: "₹15-22 LPA",
      experience: "4-7 years",
      category: "Technology",
      skills: ["Python", "Machine Learning", "SQL", "Tableau"],
      description: "Build advanced analytics solutions and machine learning models to solve complex business problems.",
      requirements: [
        "Master's degree in Data Science, Statistics, or related field",
        "4+ years in data science and machine learning",
        "Proficiency in Python, R, SQL, and ML frameworks",
        "Experience with big data technologies"
      ],
      posted: "1 day ago"
    }
  ];

  const locations = [...new Set(jobs.map(job => job.location))];
  const categories = [...new Set(jobs.map(job => job.category))];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = !selectedLocation || job.location === selectedLocation;
    const matchesCategory = !selectedCategory || job.category === selectedCategory;
    
    return matchesSearch && matchesLocation && matchesCategory;
  });

  const handleJobApplication = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you soon.",
    });
    setShowApplicationForm(false);
    setSelectedJob(null);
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
            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
                Find Your <span className="text-gradient-gold">Dream Job</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed">
                Discover exciting career opportunities with top companies across India
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-6 shadow-elegant max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Job title, company, or skills..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Locations</SelectItem>
                    {locations.map(location => (
                      <SelectItem key={location} value={location}>{location}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs Section */}
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Available Positions</h2>
                <p className="text-muted-foreground">{filteredJobs.length} jobs found</p>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedLocation('');
                    setSelectedCategory('');
                  }}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {filteredJobs.map((job) => (
                <Card key={job.id} className="service-card border-l-4 border-l-gold">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                        <CardDescription className="text-base font-medium text-primary">
                          {job.company}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="ml-4">
                        {job.category}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.experience}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Required Skills:</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Posted {job.posted}</span>
                      <Button 
                        className="hero-button"
                        onClick={() => handleJobApplication(job)}
                      >
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search criteria or check back later for new opportunities.
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedLocation('');
                    setSelectedCategory('');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Job Application Form Modal */}
        {showApplicationForm && selectedJob && (
          <div className="fixed inset-0 bg-primary/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface rounded-xl shadow-elegant max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Apply for {selectedJob.title}</h3>
                    <p className="text-muted-foreground">{selectedJob.company}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowApplicationForm(false)}
                  >
                    ×
                  </Button>
                </div>
              </div>
              
              <form onSubmit={handleSubmitApplication} className="p-6 space-y-6">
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
                    <label className="block text-sm font-medium mb-2">Experience</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0-1 years</SelectItem>
                        <SelectItem value="2-4">2-4 years</SelectItem>
                        <SelectItem value="5-8">5-8 years</SelectItem>
                        <SelectItem value="8+">8+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Cover Letter</label>
                  <Textarea 
                    placeholder="Tell us why you're perfect for this role..."
                    className="min-h-[120px]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Resume*</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Click to upload or drag and drop your resume
                    </p>
                    <p className="text-xs text-muted-foreground">PDF, DOC, DOCX up to 5MB</p>
                    <Input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                  </div>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <Button type="submit" className="hero-button flex-1">
                    <Send className="mr-2 h-4 w-4" />
                    Submit Application
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowApplicationForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Career Tips Section */}
        <section className="py-20 bg-muted/30">
          <div className="section-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Career Success Tips</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Expert advice to help you land your dream job
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="service-card text-center">
                <CheckCircle2 className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Perfect Your Resume</h3>
                <p className="text-muted-foreground text-sm">
                  Craft a compelling resume that highlights your achievements and skills relevant to your target role.
                </p>
              </div>
              
              <div className="service-card text-center">
                <Users className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Network Effectively</h3>
                <p className="text-muted-foreground text-sm">
                  Build meaningful professional relationships that can open doors to new opportunities.
                </p>
              </div>
              
              <div className="service-card text-center">
                <Briefcase className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Ace the Interview</h3>
                <p className="text-muted-foreground text-sm">
                  Prepare thoroughly, practice common questions, and showcase your passion for the role.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="section-container text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Can't Find the Right Job? <span className="text-gradient-gold">Let Us Help</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Register with us and get personalized job recommendations based on your skills and preferences.
            </p>
            <Button 
              className="hero-button"
              onClick={() => {
                window.location.href = '/contact';
              }}
            >
              Register for Job Alerts
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;