import { useCityData } from '@/hooks/useCityData';
import CitySelector from './CitySelector';
import LiveSensorGrid from './LiveSensorGrid';
import AlertsFeed from './AlertsFeed';
import CityMetricsPanel from './CityMetricsPanel';
import { Card } from '@/components/ui/card';
import { Loader2, Activity, Radio, Database, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';

const RealTimeDashboard = () => {
  const {
    cities,
    sensors,
    latestReadings,
    alerts,
    selectedCity,
    setSelectedCity,
    isLoading,
    getCityMetrics,
    getCitySensors
  } = useCityData();

  const [dataPoints, setDataPoints] = useState(0);
  const [uptime, setUptime] = useState(0);

  // Count data points
  useEffect(() => {
    setDataPoints(latestReadings.size);
  }, [latestReadings]);

  // Uptime counter
  useEffect(() => {
    const interval = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
            <p className="text-muted-foreground">Initializing Smart City Network...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="live-dashboard" className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30">
            <Radio className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm text-primary font-medium">Live Data Stream Active</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Real-Time City Monitoring
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Live sensor data from Hosur, Krishnagiri, Bengaluru, Chennai & Hyderabad
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-card/50 backdrop-blur-md border-primary/20">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/20">
                <Activity className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Cities Online</p>
                <p className="text-xl font-bold text-foreground">{cities.length}/5</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-md border-primary/20">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/20">
                <Database className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Active Sensors</p>
                <p className="text-xl font-bold text-foreground">{sensors.length}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-md border-primary/20">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <Radio className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Data Points</p>
                <p className="text-xl font-bold text-foreground">{dataPoints}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-md border-primary/20">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/20">
                <Shield className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Session Uptime</p>
                <p className="text-xl font-bold font-mono text-foreground">{formatUptime(uptime)}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* City Selector */}
        <CitySelector
          cities={cities}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />

        {/* Main Dashboard Grid */}
        {selectedCity ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <LiveSensorGrid
                sensors={getCitySensors(selectedCity.id)}
                latestReadings={latestReadings}
                cityName={selectedCity.name}
              />
              <CityMetricsPanel
                metrics={getCityMetrics(selectedCity.id)}
                cityName={selectedCity.name}
              />
            </div>
            <div>
              <AlertsFeed alerts={alerts} cities={cities} />
            </div>
          </div>
        ) : (
          <Card className="p-12 bg-card/50 backdrop-blur-md border-primary/20 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                <Activity className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Select a City to View Live Data</h3>
              <p className="text-muted-foreground">
                Click on any city card above to view real-time sensor readings, metrics, and alerts
              </p>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
};

export default RealTimeDashboard;
