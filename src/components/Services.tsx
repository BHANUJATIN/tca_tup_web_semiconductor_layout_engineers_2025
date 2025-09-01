import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const contractServices = [
    "Specialized expertise across analog, RF, and mixed-signal ICs.",
    "Proven experience from 3nm FinFET to 180nm BCD processes.",
    "Hands-on proficiency with LVS, DRC, ERC, and sign-off checks.",
    "Rapid adaptation to client design flows and PDKs.",
    "Flexible engagement for short-term projects or long-term needs."
  ];

  const endToEndServices = [
    "Floor planning and padring integration for full-chip designs.",
    "Block-level and mixed-signal integration: PLLs, ADC/DACs, bandgaps, RF.",
    "Comprehensive LVS/DRC/PEX verification flows.",
    "Design for manufacturability (DFM) to ensure high yield and reliability.",
    "Complete tapeout preparation and documentation for silicon success."
  ];


  return (
    <section id="services" className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What <span className="text-primary">We Do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive IC Layout engineering services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contract Engineers */}
          <Card className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  On-Demand
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                Contract IC Layout Engineers On-Demand
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                We provide highly skilled layout engineers who integrate seamlessly with your team and deliver results quickly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {contractServices.map((service, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-primary mr-3 mt-1 text-lg">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* End-to-End Services */}
          <Card className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  Full-Cycle
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                End-to-End IC Layout Services
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                We offer turnkey layout solutions, ensuring reliable designs from block-level to tapeout.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {endToEndServices.map((service, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-primary mr-3 mt-1 text-lg">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;