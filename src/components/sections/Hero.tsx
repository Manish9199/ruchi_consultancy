import { ArrowRight, Users, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,215,0,0.02)_25%,rgba(255,215,0,0.02)_75%,transparent_75%,transparent)]" />
      </div>

      <div className="section-container relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Connect Dreams with
            <span className="block text-gradient-gold">Opportunities</span>
            Premier HR Solutions
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Whether you're seeking your dream job or the perfect candidate, Ruchi Consultancy 
            bridges the gap with personalized HR solutions and expert guidance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="hero-button group"
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Find Top Talent
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/40"
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Services
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center p-6 bg-surface/10 rounded-xl backdrop-blur-sm border border-primary-foreground/10">
              <Users className="h-8 w-8 text-gold mb-3" />
              <div className="text-3xl font-bold text-primary-foreground mb-1">500+</div>
              <div className="text-primary-foreground/70 text-sm">Successful Placements</div>
            </div>
            <div className="flex flex-col items-center p-6 bg-surface/10 rounded-xl backdrop-blur-sm border border-primary-foreground/10">
              <Award className="h-8 w-8 text-gold mb-3" />
              <div className="text-3xl font-bold text-primary-foreground mb-1">50+</div>
              <div className="text-primary-foreground/70 text-sm">Happy Clients</div>
            </div>
            <div className="flex flex-col items-center p-6 bg-surface/10 rounded-xl backdrop-blur-sm border border-primary-foreground/10">
              <TrendingUp className="h-8 w-8 text-gold mb-3" />
              <div className="text-3xl font-bold text-primary-foreground mb-1">98%</div>
              <div className="text-primary-foreground/70 text-sm">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-20 fill-background">
          <path d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,48C840,43,960,53,1080,64C1200,75,1320,85,1380,90.7L1440,96L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" />
        </svg>
      </div>
    </section>
  );
}