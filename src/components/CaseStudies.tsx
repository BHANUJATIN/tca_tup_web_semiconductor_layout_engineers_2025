import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CaseStudyModal from "./CaseStudyModal";

interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  context: string;
  problem: string;
  solution: string[];
  impact: string[];
  tools: string;
}

const caseStudiesData: CaseStudy[] = [

  {
    id: "17",
    title: "Optimized PMIC layouts for advanced nodes",
    subtitle: "Apple",
    description: "Delivered high-density analog block layouts for Apple’s power management ICs in TSMC 55nm/3nm nodes.",
    context: "Delivered high-density analog block layouts for Apple’s power management ICs in TSMC 55nm/3nm nodes.",
    problem: "Apple required ultra-compact, high-performance PMIC layouts with strict LVS/DRC compliance.",
    solution: [
      "Teamup engineers optimized floorplanning and routing for blocks like bandgaps, LDOs, and charge pumps.",
      "Used Cadence Virtuoso and Calibre for precision design."
    ],
    impact: [
      "Reduced verification cycles.",
      "Enabled first-pass silicon success for Apple consumer devices."
    ],
    tools: "TSMC 3nm/55nm, Cadence Virtuoso, Calibre LVS/DRC"
  },
  {
    id: "18",
    title: "SerDes layouts at 3nm & 5nm",
    subtitle: "Broadcom",
    description: "Teamup contributed to SerDes layouts operating at 112Gbps in TSMC advanced FinFET nodes.",
    context: "Teamup contributed to SerDes layouts operating at 112Gbps in TSMC advanced FinFET nodes.",
    problem: "Broadcom needed precise layout design for high-speed SerDes with strict power integrity and coupling limits.",
    solution: [
      "Created custom floorplans and routing for PLLs, clock distribution, and high-speed analog blocks."
    ],
    impact: [
      "Achieved reduced jitter and enhanced reliability.",
      "Supported data center performance requirements."
    ],
    tools: "TSMC 3nm/5nm, Virtuoso XL, Calibre sign-off"
  },
  {
    id: "19",
    title: "RFIC layouts for GNSS & Modem",
    subtitle: "Samsung",
    description: "Contributed to compact RF front-end layouts for Samsung’s next-gen smartphone modems.",
    context: "Contributed to compact RF front-end layouts for Samsung’s next-gen smartphone modems.",
    problem: "RFIC blocks needed compact, noise-optimized layouts to fit in smartphone chipsets.",
    solution: [
      "Implemented custom layout for LNAs, mixers, and TIAs.",
      "Applied shielding and parasitic-aware strategies."
    ],
    impact: [
      "Enabled stable GNSS receiver performance.",
      "Reduced coupling issues in production."
    ],
    tools: "TSMC 28nm CMOS, Virtuoso XL, Calibre"
  },
  {
    id: "20",
    title: "RF Switch & LNA Layout",
    subtitle: "SpaceX",
    description: "RF switch and LNA for aerospace apps. Led layout of RF switches and LNAs for aerospace-grade communication systems.",
    context: "RF switch and LNA for aerospace apps. Led layout of RF switches and LNAs for aerospace-grade communication systems.",
    problem: "SpaceX needed radiation-tolerant, reliable RFIC layouts for aerospace-grade systems.",
    solution: [
      "Created optimized floorplans with robust ESD protection.",
      "Implemented parasitic mitigation strategies."
    ],
    impact: [
      "Improved performance stability under extreme conditions.",
      "Supported aerospace communication reliability."
    ],
    tools: "TSMC 16nm FinFET, HFSS, Virtuoso ICADVM, Calibre"
  }


];

const CaseStudies = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCaseStudyClick = (caseStudy: CaseStudy) => {
    setSelectedCase(caseStudy);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary">Case Studies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world Layout engineering solutions that delivered measurable results
            for leading semiconductor companies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">


          {caseStudiesData.map((caseStudy, index) => (
            <Card
              key={caseStudy.id}
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover group cursor-pointer animate-slide-up flex flex-col h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleCaseStudyClick(caseStudy)}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {caseStudy.title}
                </CardTitle>
                <CardDescription className="text-primary ">
                  {caseStudy.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col h-full">
                <p className="text-muted-foreground leading-relaxed flex-1">
                  {caseStudy.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full sm:w-1/2 px-6 py-2 border-primary text-primary 
             hover:bg-primary hover:text-primary-foreground 
             transition-all duration-300 mt-4"
                >
                  Read Full Case Study
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <CaseStudyModal
        caseStudy={selectedCase}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default CaseStudies;