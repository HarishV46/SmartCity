import { useRef, useState, useEffect } from "react";
import { Cpu, Database, Brain, Layers, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: <Database className="w-8 h-8" />,
    number: "01",
    title: "Data Ingestion",
    description:
      "Collect real-time data from millions of IoT sensors, traffic cameras, utility meters, and public systems across the city.",
  },
  {
    icon: <Layers className="w-8 h-8" />,
    number: "02",
    title: "Digital Twin Modeling",
    description:
      "Create a living 3D replica of the city that mirrors physical infrastructure, systems, and human activities in real-time.",
  },
  {
    icon: <Brain className="w-8 h-8" />,
    number: "03",
    title: "AI Analysis",
    description:
      "Apply machine learning models to identify patterns, anomalies, and predict future states across all urban systems.",
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    number: "04",
    title: "Automated Response",
    description:
      "Execute intelligent interventions through connected systems—optimizing traffic signals, energy distribution, and emergency response.",
  },
];

const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Animated connection line */}
      <div className="absolute left-1/2 top-48 bottom-48 w-px bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent hidden lg:block" />

      <div className="container mx-auto px-6 relative z-10" ref={sectionRef}>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/30 mb-6">
            <span className="text-sm font-medium text-cyan-400">The Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">How </span>
            <span className="gradient-text">UrbanAI</span>
            <span className="text-foreground"> Works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From data collection to intelligent action—our platform transforms
            raw urban data into actionable insights in milliseconds.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`relative group cursor-pointer transition-all duration-500 ${
                index % 2 === 1 ? "lg:translate-y-16" : ""
              }`}
              onMouseEnter={() => setActiveStep(index)}
            >
              {/* Card */}
              <div
                className={`p-8 rounded-2xl border transition-all duration-500 ${
                  activeStep === index
                    ? "glass border-cyan-400/50 shadow-lg shadow-cyan-400/10"
                    : "bg-card/50 border-border hover:border-cyan-400/30"
                }`}
              >
                {/* Step Number */}
                <div
                  className={`text-6xl font-bold mb-4 transition-all duration-300 ${
                    activeStep === index
                      ? "gradient-text"
                      : "text-muted-foreground/20"
                  }`}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${
                    activeStep === index
                      ? "bg-gradient-to-br from-cyan-400 to-blue-500 text-background shadow-lg shadow-cyan-400/30"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-semibold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow indicator */}
                {index < steps.length - 1 && (
                  <div className="absolute -bottom-4 right-8 lg:hidden">
                    <ArrowRight
                      className={`w-6 h-6 transform rotate-90 transition-colors ${
                        activeStep === index ? "text-cyan-400" : "text-muted"
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Connection dot for desktop */}
              <div
                className={`hidden lg:block absolute w-4 h-4 rounded-full transition-all duration-300 ${
                  index % 2 === 0 ? "-right-10" : "-left-10"
                } top-1/2 -translate-y-1/2 ${
                  activeStep === index
                    ? "bg-cyan-400 shadow-lg shadow-cyan-400/50"
                    : "bg-muted-foreground/30"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
