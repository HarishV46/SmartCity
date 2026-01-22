import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Brain, TrendingUp, TrendingDown, AlertTriangle, Zap, Droplets, Wind, Car } from "lucide-react";

interface Prediction {
  id: string;
  category: string;
  icon: React.ReactNode;
  title: string;
  currentValue: number;
  predictedValue: number;
  unit: string;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
  alert: boolean;
  alertMessage?: string;
}

interface ForecastPoint {
  time: string;
  actual: number;
  predicted: number;
  upperBound: number;
  lowerBound: number;
}

const PredictiveAnalytics = () => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [forecastData, setForecastData] = useState<ForecastPoint[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('traffic');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isUpdating, setIsUpdating] = useState(false);

  const generatePredictions = useCallback((): Prediction[] => {
    const baseValues = {
      traffic: 3500 + Math.random() * 1000,
      energy: 4200 + Math.random() * 800,
      air: 68 + Math.random() * 20,
      water: 82 + Math.random() * 15,
    };

    return [
      {
        id: 'traffic',
        category: 'traffic',
        icon: <Car className="w-5 h-5" />,
        title: 'Traffic Flow',
        currentValue: Math.round(baseValues.traffic),
        predictedValue: Math.round(baseValues.traffic * (1 + (Math.random() - 0.4) * 0.3)),
        unit: 'vehicles/hr',
        confidence: 85 + Math.random() * 10,
        trend: Math.random() > 0.5 ? 'up' : 'down',
        alert: Math.random() > 0.7,
        alertMessage: 'Peak congestion expected in District 4 at 17:30',
      },
      {
        id: 'energy',
        category: 'energy',
        icon: <Zap className="w-5 h-5" />,
        title: 'Energy Demand',
        currentValue: Math.round(baseValues.energy),
        predictedValue: Math.round(baseValues.energy * (1 + (Math.random() - 0.4) * 0.2)),
        unit: 'MWh',
        confidence: 88 + Math.random() * 8,
        trend: Math.random() > 0.6 ? 'up' : 'down',
        alert: Math.random() > 0.8,
        alertMessage: 'Grid load approaching 85% capacity',
      },
      {
        id: 'air',
        category: 'air',
        icon: <Wind className="w-5 h-5" />,
        title: 'Air Quality Index',
        currentValue: Math.round(baseValues.air),
        predictedValue: Math.round(baseValues.air * (1 + (Math.random() - 0.5) * 0.15)),
        unit: 'AQI',
        confidence: 82 + Math.random() * 12,
        trend: Math.random() > 0.5 ? 'down' : 'up',
        alert: baseValues.air > 80,
        alertMessage: 'AQI may exceed safe levels in industrial zone',
      },
      {
        id: 'water',
        category: 'water',
        icon: <Droplets className="w-5 h-5" />,
        title: 'Water Reservoir',
        currentValue: Math.round(baseValues.water),
        predictedValue: Math.round(baseValues.water * (1 + (Math.random() - 0.5) * 0.1)),
        unit: '%',
        confidence: 91 + Math.random() * 6,
        trend: Math.random() > 0.4 ? 'stable' : 'down',
        alert: baseValues.water < 75,
        alertMessage: 'Reservoir levels may drop below optimal threshold',
      },
    ];
  }, []);

  const generateForecastData = useCallback((category: string): ForecastPoint[] => {
    const points: ForecastPoint[] = [];
    const now = new Date();
    let baseValue = 0;

    switch (category) {
      case 'traffic':
        baseValue = 3500;
        break;
      case 'energy':
        baseValue = 4200;
        break;
      case 'air':
        baseValue = 72;
        break;
      case 'water':
        baseValue = 85;
        break;
    }

    // Past 6 hours (actual data)
    for (let i = -6; i <= 0; i++) {
      const time = new Date(now.getTime() + i * 60 * 60 * 1000);
      const hourOfDay = time.getHours();
      const variation = Math.sin(hourOfDay / 24 * Math.PI * 2) * 0.3;
      const value = baseValue * (1 + variation + (Math.random() - 0.5) * 0.1);

      points.push({
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        actual: Math.round(value),
        predicted: Math.round(value),
        upperBound: Math.round(value * 1.1),
        lowerBound: Math.round(value * 0.9),
      });
    }

    // Future 6 hours (predicted data)
    for (let i = 1; i <= 6; i++) {
      const time = new Date(now.getTime() + i * 60 * 60 * 1000);
      const hourOfDay = time.getHours();
      const variation = Math.sin(hourOfDay / 24 * Math.PI * 2) * 0.3;
      const predictedValue = baseValue * (1 + variation + (Math.random() - 0.5) * 0.05);
      const uncertainty = i * 0.03;

      points.push({
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        actual: 0,
        predicted: Math.round(predictedValue),
        upperBound: Math.round(predictedValue * (1 + uncertainty)),
        lowerBound: Math.round(predictedValue * (1 - uncertainty)),
      });
    }

    return points;
  }, []);

  const updatePredictions = useCallback(() => {
    setIsUpdating(true);
    setTimeout(() => {
      setPredictions(generatePredictions());
      setForecastData(generateForecastData(selectedCategory));
      setLastUpdate(new Date());
      setIsUpdating(false);
    }, 300);
  }, [generatePredictions, generateForecastData, selectedCategory]);

  // Initial load
  useEffect(() => {
    updatePredictions();
  }, []);

  // Update on category change
  useEffect(() => {
    setForecastData(generateForecastData(selectedCategory));
  }, [selectedCategory, generateForecastData]);

  // Auto-update every 10 seconds
  useEffect(() => {
    const interval = setInterval(updatePredictions, 10000);
    return () => clearInterval(interval);
  }, [updatePredictions]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-cyan-400" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-purple-400" />;
      default:
        return <span className="w-4 h-4 text-muted-foreground">—</span>;
    }
  };

  const getChangePercent = (current: number, predicted: number) => {
    const change = ((predicted - current) / current) * 100;
    return change.toFixed(1);
  };

  return (
    <Card variant="glass" className="w-full">
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Brain className={`w-5 h-5 text-purple-400 ${isUpdating ? 'animate-pulse' : ''}`} />
            AI Predictive Analytics
            <Badge variant="outline" className="ml-2 text-xs">
              Live
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className={`w-2 h-2 rounded-full ${isUpdating ? 'bg-yellow-400' : 'bg-green-400'} animate-pulse`} />
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Prediction Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {predictions.map((prediction) => (
            <div
              key={prediction.id}
              onClick={() => setSelectedCategory(prediction.id)}
              className={`p-4 rounded-lg cursor-pointer transition-all ${
                selectedCategory === prediction.id
                  ? 'bg-primary/20 border-2 border-primary'
                  : 'bg-muted/30 border border-border/50 hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-muted/50">
                  {prediction.icon}
                </div>
                {prediction.alert && (
                  <AlertTriangle className="w-4 h-4 text-yellow-400 animate-pulse" />
                )}
              </div>
              <div className="text-xs text-muted-foreground mb-1">{prediction.title}</div>
              <div className="text-xl font-bold text-foreground">
                {prediction.currentValue.toLocaleString()}
                <span className="text-xs text-muted-foreground ml-1">{prediction.unit}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                {getTrendIcon(prediction.trend)}
                <span className={`text-xs ${
                  prediction.trend === 'up' ? 'text-cyan-400' : 
                  prediction.trend === 'down' ? 'text-purple-400' : 'text-muted-foreground'
                }`}>
                  {getChangePercent(prediction.currentValue, prediction.predictedValue)}%
                </span>
                <span className="text-xs text-muted-foreground">predicted</span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                Confidence: {prediction.confidence.toFixed(0)}%
              </div>
            </div>
          ))}
        </div>

        {/* Alert Banner */}
        {predictions.find(p => p.id === selectedCategory)?.alert && (
          <div className="mb-6 p-3 rounded-lg bg-yellow-400/10 border border-yellow-400/30 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <p className="text-sm text-yellow-200">
              {predictions.find(p => p.id === selectedCategory)?.alertMessage}
            </p>
          </div>
        )}

        {/* Forecast Chart */}
        <div className="mt-4">
          <div className="text-sm font-medium mb-3 flex items-center gap-2">
            <span>6-Hour Forecast:</span>
            <span className="text-primary">
              {predictions.find(p => p.id === selectedCategory)?.title}
            </span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(280, 100%, 65%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(280, 100%, 65%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(187, 100%, 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(187, 100%, 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 47%, 15%)" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(215, 20%, 55%)" 
                fontSize={11}
              />
              <YAxis 
                stroke="hsl(215, 20%, 55%)" 
                fontSize={11}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222, 47%, 10%)",
                  border: "1px solid hsl(187, 100%, 50%, 0.3)",
                  borderRadius: "8px",
                }}
              />
              <ReferenceLine 
                x={forecastData[6]?.time} 
                stroke="hsl(215, 20%, 40%)" 
                strokeDasharray="5 5"
                label={{ value: 'Now', position: 'top', fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
              />
              <Area
                type="monotone"
                dataKey="upperBound"
                stroke="none"
                fill="hsl(280, 100%, 65%)"
                fillOpacity={0.1}
              />
              <Area
                type="monotone"
                dataKey="lowerBound"
                stroke="none"
                fill="hsl(222, 47%, 10%)"
                fillOpacity={1}
              />
              <Area
                type="monotone"
                dataKey="actual"
                stroke="hsl(187, 100%, 50%)"
                fill="url(#actualGradient)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="hsl(280, 100%, 65%)"
                fill="url(#predictedGradient)"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
          
          {/* Chart Legend */}
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-cyan-400" />
              <span className="text-muted-foreground">Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-purple-400" style={{ borderStyle: 'dashed', borderWidth: '1px', borderColor: 'hsl(280, 100%, 65%)' }} />
              <span className="text-muted-foreground">AI Prediction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-3 bg-purple-400/20 rounded" />
              <span className="text-muted-foreground">Confidence Range</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictiveAnalytics;
