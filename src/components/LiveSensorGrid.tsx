import { Sensor, SensorReading } from '@/hooks/useCityData';
import { Card } from '@/components/ui/card';
import { 
  Wind, Thermometer, Droplets, Car, Zap, Waves, Volume2, Cloud,
  TrendingUp, TrendingDown, Minus
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface LiveSensorGridProps {
  sensors: Sensor[];
  latestReadings: Map<string, SensorReading>;
  cityName: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wind: Wind,
  thermometer: Thermometer,
  droplets: Droplets,
  car: Car,
  zap: Zap,
  waves: Waves,
  'volume-2': Volume2,
  cloud: Cloud
};

const LiveSensorGrid = ({ sensors, latestReadings, cityName }: LiveSensorGridProps) => {
  const [previousReadings, setPreviousReadings] = useState<Map<string, number>>(new Map());
  const [flashingSensors, setFlashingSensors] = useState<Set<string>>(new Set());

  // Group sensors by type
  const sensorsByType = sensors.reduce((acc, sensor) => {
    const typeName = sensor.sensor_types.name;
    if (!acc[typeName]) {
      acc[typeName] = [];
    }
    acc[typeName].push(sensor);
    return acc;
  }, {} as Record<string, Sensor[]>);

  // Calculate average for each sensor type
  const averages = Object.entries(sensorsByType).map(([typeName, typeSensors]) => {
    const values = typeSensors
      .map(s => latestReadings.get(s.id)?.value)
      .filter((v): v is number => v !== undefined);
    
    const avg = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;
    const sensor = typeSensors[0];
    
    return {
      typeName,
      average: Math.round(avg * 100) / 100,
      unit: sensor.sensor_types.unit,
      icon: sensor.sensor_types.icon,
      sensorCount: typeSensors.length
    };
  });

  // Track value changes for animations
  useEffect(() => {
    const newPrevious = new Map<string, number>();
    const flashing = new Set<string>();

    averages.forEach(({ typeName, average }) => {
      const prev = previousReadings.get(typeName);
      if (prev !== undefined && prev !== average) {
        flashing.add(typeName);
      }
      newPrevious.set(typeName, average);
    });

    setPreviousReadings(newPrevious);
    setFlashingSensors(flashing);

    const timeout = setTimeout(() => setFlashingSensors(new Set()), 500);
    return () => clearTimeout(timeout);
  }, [latestReadings]);

  const getTrend = (typeName: string, current: number) => {
    const prev = previousReadings.get(typeName);
    if (prev === undefined) return 'stable';
    if (current > prev) return 'up';
    if (current < prev) return 'down';
    return 'stable';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">
          Live Sensors - {cityName}
        </h2>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Real-time data streaming
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {averages.map(({ typeName, average, unit, icon, sensorCount }) => {
          const IconComponent = iconMap[icon] || Activity;
          const trend = getTrend(typeName, average);
          const isFlashing = flashingSensors.has(typeName);

          return (
            <Card
              key={typeName}
              className={cn(
                "p-4 bg-card/50 backdrop-blur-md border-primary/20 transition-all duration-300",
                isFlashing && "ring-2 ring-primary animate-pulse"
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg bg-primary/20">
                  <IconComponent className="w-5 h-5 text-primary" />
                </div>
                <div className={cn(
                  "flex items-center text-xs",
                  trend === 'up' && "text-green-400",
                  trend === 'down' && "text-red-400",
                  trend === 'stable' && "text-muted-foreground"
                )}>
                  {trend === 'up' && <TrendingUp className="w-3 h-3" />}
                  {trend === 'down' && <TrendingDown className="w-3 h-3" />}
                  {trend === 'stable' && <Minus className="w-3 h-3" />}
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">{typeName}</p>
                <p className={cn(
                  "text-2xl font-bold text-foreground transition-all duration-300",
                  isFlashing && "text-primary"
                )}>
                  {average.toLocaleString()}
                  <span className="text-xs ml-1 text-muted-foreground">{unit}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {sensorCount} sensors active
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// Need to import Activity for fallback
import { Activity } from 'lucide-react';

export default LiveSensorGrid;
