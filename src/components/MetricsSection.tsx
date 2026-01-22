import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Users, Zap, Building2 } from "lucide-react";

interface MetricCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  trend: string;
  delay: number;
}

const MetricCard = ({ icon, value, label, trend, delay }: MetricCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <Card variant="metric" className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-lg bg-cyan-400/10 border border-cyan-400/20">
            {icon}
          </div>
          <div className="flex items-center gap-1 text-sm text-green-400">
            <TrendingUp className="w-3 h-3" />
            <span>{trend}</span>
          </div>
        </div>
        <div className="text-4xl font-bold gradient-text mb-2">{value}</div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </Card>
    </div>
  );
};

const MetricsSection = () => {
  const metrics = [
    {
      icon: <Building2 className="w-5 h-5 text-cyan-400" />,
      value: "2.4M+",
      label: "Buildings Monitored",
      trend: "+12.5%",
    },
    {
      icon: <Users className="w-5 h-5 text-cyan-400" />,
      value: "85M+",
      label: "Citizens Served",
      trend: "+8.3%",
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      value: "42%",
      label: "Energy Reduction",
      trend: "+15.2%",
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-cyan-400" />,
      value: "99.7%",
      label: "Prediction Accuracy",
      trend: "+2.1%",
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 mesh-bg" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} {...metric} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
