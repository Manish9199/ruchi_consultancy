import { Shield, Clock, Users, Award, Globe, Zap } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Trusted Expertise',
    description: 'Over a decade of proven success in HR consulting and talent acquisition across diverse industries.'
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    description: 'Efficient processes and dedicated teams ensure faster hiring cycles without compromising quality.'
  },
  {
    icon: Users,
    title: 'Personalized Service',
    description: 'Tailored solutions that align with your unique company culture and specific requirements.'
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    description: 'Rigorous screening processes and thorough background checks guarantee the highest quality candidates.'
  },
  {
    icon: Globe,
    title: 'Wide Network',
    description: 'Extensive global network of professionals and strategic partnerships for comprehensive reach.'
  },
  {
    icon: Zap,
    title: 'Innovative Approach',
    description: 'Leveraging cutting-edge technology and modern recruitment methodologies for optimal results.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Why Choose <span className="text-gradient-gold">Ruchi Consultancy</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We combine industry expertise, innovative technology, and personalized service 
            to deliver exceptional results that drive your business forward.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl p-8 shadow-card hover:shadow-elegant transition-smooth hover:-translate-y-2 border border-border group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <feature.icon className="h-7 w-7 text-gold" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-gold transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-gradient-primary rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-gold">500+</div>
              <div className="text-primary-foreground/80 text-sm">Successful Placements</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-gold">50+</div>
              <div className="text-primary-foreground/80 text-sm">Enterprise Clients</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-gold">98%</div>
              <div className="text-primary-foreground/80 text-sm">Client Satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-gold">15+</div>
              <div className="text-primary-foreground/80 text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}