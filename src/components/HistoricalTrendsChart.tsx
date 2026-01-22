import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Calendar, TrendingUp, RefreshCw } from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { format, subDays, subHours } from 'date-fns';

interface HistoricalData {
  timestamp: string;
  traffic: number;
  energy: number;
  airQuality: number;
  water: number;
}

const HistoricalTrendsChart = () => {
  const [dateRange, setDateRange] = useState<'24h' | '7d' | '30d' | '90d'>('7d');
  const [selectedMetric, setSelectedMetric] = useState<'all' | 'traffic' | 'energy' | 'air' | 'water'>('all');
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const generateHistoricalData = () => {
    const dataPoints: HistoricalData[] = [];
    let points = 24;
    let intervalHours = 1;

    switch (dateRange) {
      case '24h':
        points = 24;
        intervalHours = 1;
        break;
      case '7d':
        points = 28;
        intervalHours = 6;
        break;
      case '30d':
        points = 30;
        intervalHours = 24;
        break;
      case '90d':
        points = 30;
        intervalHours = 72;
        break;
    }

    for (let i = points; i >= 0; i--) {
      const date = subHours(new Date(), i * intervalHours);
      const baseTraffic = 3000 + Math.sin(i * 0.5) * 1500;
      const baseEnergy = 4000 + Math.cos(i * 0.3) * 1000;
      const baseAir = 75 + Math.sin(i * 0.2) * 20;
      const baseWater = 85 + Math.cos(i * 0.4) * 10;

      dataPoints.push({
        timestamp: dateRange === '24h' 
          ? format(date, 'HH:mm')
          : dateRange === '7d'
          ? format(date, 'EEE HH:mm')
          : format(date, 'MMM dd'),
        traffic: Math.round(baseTraffic + (Math.random() - 0.5) * 500),
        energy: Math.round(baseEnergy + (Math.random() - 0.5) * 300),
        airQuality: Math.round(baseAir + (Math.random() - 0.5) * 10),
        water: Math.round(baseWater + (Math.random() - 0.5) * 5),
      });
    }

    return dataPoints;
  };

  const fetchHistoricalData = async () => {
    setIsLoading(true);
    // Simulate fetching - in production, this would query sensor_readings with date filters
    await new Promise(resolve => setTimeout(resolve, 500));
    setHistoricalData(generateHistoricalData());
    setIsLoading(false);
  };

  useEffect(() => {
    fetchHistoricalData();
  }, [dateRange]);

  const getVisibleLines = () => {
    if (selectedMetric === 'all') {
      return ['traffic', 'energy', 'airQuality', 'water'];
    }
    const metricMap: Record<string, string> = {
      traffic: 'traffic',
      energy: 'energy',
      air: 'airQuality',
      water: 'water',
    };
    return [metricMap[selectedMetric]];
  };

  const lineColors: Record<string, string> = {
    traffic: 'hsl(187, 100%, 50%)',
    energy: 'hsl(280, 100%, 65%)',
    airQuality: 'hsl(120, 70%, 45%)',
    water: 'hsl(220, 100%, 60%)',
  };

  const lineNames: Record<string, string> = {
    traffic: 'Traffic Flow',
    energy: 'Energy (kWh)',
    airQuality: 'Air Quality Index',
    water: 'Water Level (%)',
  };

  return (
    <Card variant="glass" className="w-full">
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="w-5 h-5 text-cyan-400" />
            Historical Sensor Trends
          </CardTitle>
          <div className="flex flex-wrap items-center gap-3">
            {/* Date Range Filter */}
            <div className="flex gap-1 p-1 rounded-lg bg-muted/50 border border-border/50">
              {(['24h', '7d', '30d', '90d'] as const).map((range) => (
                <Button
                  key={range}
                  variant={dateRange === range ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDateRange(range)}
                  className="px-3 py-1 text-xs"
                >
                  {range}
                </Button>
              ))}
            </div>

            {/* Metric Filter */}
            <Select value={selectedMetric} onValueChange={(v) => setSelectedMetric(v as typeof selectedMetric)}>
              <SelectTrigger className="w-[140px] h-8 text-xs">
                <SelectValue placeholder="Select metric" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Metrics</SelectItem>
                <SelectItem value="traffic">Traffic Flow</SelectItem>
                <SelectItem value="energy">Energy</SelectItem>
                <SelectItem value="air">Air Quality</SelectItem>
                <SelectItem value="water">Water Level</SelectItem>
              </SelectContent>
            </Select>

            {/* Refresh Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={fetchHistoricalData}
              disabled={isLoading}
              className="h-8"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 47%, 15%)" />
              <XAxis 
                dataKey="timestamp" 
                stroke="hsl(215, 20%, 55%)" 
                fontSize={11}
                tickMargin={10}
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
              <Legend />
              {getVisibleLines().map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={lineNames[key]}
                  stroke={lineColors[key]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
        
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-4 border-t border-border/50">
          {getVisibleLines().map((key) => {
            const values = historicalData.map(d => d[key as keyof HistoricalData] as number);
            const avg = values.reduce((a, b) => a + b, 0) / values.length;
            const max = Math.max(...values);
            const min = Math.min(...values);
            
            return (
              <div key={key} className="text-center p-3 rounded-lg bg-muted/30">
                <div className="text-xs text-muted-foreground mb-1">{lineNames[key]}</div>
                <div className="text-lg font-bold" style={{ color: lineColors[key] }}>
                  {Math.round(avg).toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Range: {Math.round(min).toLocaleString()} - {Math.round(max).toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default HistoricalTrendsChart;
