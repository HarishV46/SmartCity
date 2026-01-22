import { CityMetric } from '@/hooks/useCityData';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Minus, Zap, Car, Wind, Droplets, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CityMetricsPanelProps {
  metrics: CityMetric[];
  cityName: string;
}

const metricConfig: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  energy_efficiency: { label: 'Energy Efficiency', icon: Zap, color: 'from-yellow-500 to-orange-500' },
  traffic_flow: { label: 'Traffic Flow', icon: Car, color: 'from-blue-500 to-cyan-500' },
  air_quality: { label: 'Air Quality', icon: Wind, color: 'from-green-500 to-emerald-500' },
  water_management: { label: 'Water Management', icon: Droplets, color: 'from-cyan-500 to-blue-500' },
  citizen_satisfaction: { label: 'Citizen Satisfaction', icon: Users, color: 'from-purple-500 to-pink-500' }
};

const CityMetricsPanel = ({ metrics, cityName }: CityMetricsPanelProps) => {
  return (
    <Card className="p-4 bg-card/50 backdrop-blur-md border-primary/20">
      <h3 className="font-semibold text-foreground mb-4">
        {cityName} Performance Metrics
      </h3>

      <div className="space-y-4">
        {metrics.map((metric) => {
          const config = metricConfig[metric.metric_type];
          if (!config) return null;

          const IconComponent = config.icon;
          const trend = metric.change_percent > 0 ? 'up' : metric.change_percent < 0 ? 'down' : 'stable';

          return (
            <div key={metric.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IconComponent className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{config.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">
                    {Math.round(metric.value)}%
                  </span>
                  <div className={cn(
                    "flex items-center text-xs",
                    trend === 'up' && "text-green-400",
                    trend === 'down' && "text-red-400",
                    trend === 'stable' && "text-muted-foreground"
                  )}>
                    {trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
                    {trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
                    {trend === 'stable' && <Minus className="w-3 h-3 mr-1" />}
                    {Math.abs(metric.change_percent).toFixed(1)}%
                  </div>
                </div>
              </div>
              <div className="relative h-2 bg-muted/30 rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-500", config.color)}
                  style={{ width: `${Math.min(100, metric.value)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default CityMetricsPanel;
