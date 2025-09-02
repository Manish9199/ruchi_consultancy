import { Search, Users, GraduationCap, Target, TrendingUp, Building } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'Executive Search',
    description: 'Find top-tier executives and senior leadership talent for your organization with our comprehensive executive search services.',
    features: ['C-Suite Recruitment', 'Senior Management', 'Board Positions', 'Confidential Search']
  },
  {
    icon: Users,
    title: 'Talent Acquisition',
    description: 'End-to-end recruitment solutions to help you find the perfect candidates across all industries and skill levels.',
    features: ['Full-Cycle Recruitment', 'Volume Hiring', 'Specialized Roles', 'Global Talent Pool']
  },
  {
    icon: GraduationCap,
    title: 'Campus Recruitment',
    description: 'Connect with fresh talent through our extensive campus recruitment network and graduate placement programs.',
    features: ['Graduate Programs', 'Internship Placement', 'Campus Partnerships', 'Bulk Hiring']
  },
  {
    icon: Target,
    title: 'HR Consulting',
    description: 'Strategic HR consulting services to optimize your human resources processes and organizational effectiveness.',
    features: ['HR Strategy', 'Policy Development', 'Process Optimization', 'Compliance Support']
  },
  {
    icon: TrendingUp,
    title: 'Training & Development',
    description: 'Comprehensive training programs designed to enhance skills and drive professional growth across your organization.',
    features: ['Leadership Training', 'Skill Development', 'Corporate Training', 'Performance Enhancement']
  },
  {
    icon: Building,
    title: 'Industry Solutions',
    description: 'Specialized recruitment and HR solutions tailored to specific industry requirements and market dynamics.',
    features: ['Industry Expertise', 'Market Intelligence', 'Sector-Specific Solutions', 'Compliance Knowledge']
  }
];

export default function Services() {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Our <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive HR solutions designed to meet your unique business needs. 
            From executive search to training & development, we deliver excellence at every step.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-gold rounded-xl flex items-center justify-center shadow-gold group-hover:shadow-elegant transition-smooth group-hover:scale-110">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-card-foreground group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Learn More Link */}
                <div className="pt-4">
                  <a 
                    href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`}
                    className="inline-flex items-center text-gold font-medium hover:text-gold-dark transition-colors group/link"
                  >
                    Learn More
                    <svg 
                      className="ml-2 h-4 w-4 group-hover/link:translate-x-1 transition-transform" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-hero rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your HR Strategy?
            </h3>
            <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how our expertise can help you build a stronger, more efficient workforce.
            </p>
            <button className="hero-button">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}