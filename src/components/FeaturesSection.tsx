import { useRef, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Car,
  Lightbulb,
  TreePine,
  Shield,
  Droplets,
  Building2,
  Wifi,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: <Car className="w-8 h-8" />,
    title: "Traffic Intelligence",
    description:
      "AI-driven traffic flow optimization reducing congestion by up to 35% through real-time signal coordination and predictive routing.",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Smart Energy Grid",
    description:
      "Dynamic energy distribution with demand forecasting, renewable integration, and automated load balancing across districts.",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: <TreePine className="w-8 h-8" />,
    title: "Environmental Monitoring",
    description:
      "Comprehensive air quality, noise pollution, and urban heat tracking with predictive environmental impact modeling.",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Public Safety",
    description:
      "Intelligent emergency response coordination with real-time incident detection and optimized resource deployment.",
    gradient: "from-red-400 to-pink-500",
  },
  {
    icon: <Droplets className="w-8 h-8" />,
    title: "Water Management",
    description:
      "Smart water network monitoring with leak detection, quality analysis, and consumption optimization algorithms.",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Infrastructure Health",
    description:
      "Structural monitoring of bridges, buildings, and utilities with predictive maintenance scheduling.",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Connected IoT",
    description:
      "Unified platform for millions of sensors and devices with edge computing and real-time data processing.",
    gradient: "from-cyan-400 to-teal-500",
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Predictive Analytics",
    description:
      "Machine learning models forecasting urban patterns, resource demands, and potential system failures.",
    gradient: "from-pink-400 to-rose-500",
  },
];

const FeatureCard = ({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 75);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <Card
        variant="glass"
        className="group cursor-pointer hover:scale-[1.02]"
      >
        <CardContent className="p-6">
          <div
            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 text-background shadow-lg group-hover:scale-110 transition-transform duration-300`}
          >
            {feature.icon}
          </div>
          <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-cyan-400 transition-colors">
            {feature.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {feature.description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/30 mb-6">
            <span className="text-sm font-medium text-cyan-400">
              Comprehensive Solutions
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Intelligent Systems for </span>
            <span className="gradient-text">Every Urban Challenge</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our platform integrates multiple urban domains into a unified
            digital twin, enabling cross-system optimization and holistic city
            management.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
