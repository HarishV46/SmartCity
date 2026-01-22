import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface City {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  population: number;
  area_sq_km: number;
  status: string;
}

export interface SensorReading {
  id: string;
  sensor_id: string;
  value: number;
  recorded_at: string;
}

export interface Alert {
  id: string;
  city_id: string;
  sensor_id: string | null;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  is_resolved: boolean;
  created_at: string;
}

export interface CityMetric {
  id: string;
  city_id: string;
  metric_type: string;
  value: number;
  change_percent: number;
  recorded_at: string;
}

export interface Sensor {
  id: string;
  city_id: string;
  sensor_type_id: string;
  location_name: string;
  latitude: number;
  longitude: number;
  status: string;
  sensor_types: {
    name: string;
    unit: string;
    icon: string;
  };
}

export const useCityData = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [latestReadings, setLatestReadings] = useState<Map<string, SensorReading>>(new Map());
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [metrics, setMetrics] = useState<CityMetric[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initial data fetch
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [citiesRes, sensorsRes, alertsRes, metricsRes] = await Promise.all([
          supabase.from('cities').select('*'),
          supabase.from('sensors').select(`
            *,
            sensor_types (name, unit, icon)
          `),
          supabase.from('alerts').select('*').order('created_at', { ascending: false }).limit(50),
          supabase.from('city_metrics').select('*')
        ]);

        if (citiesRes.data) setCities(citiesRes.data);
        if (sensorsRes.data) setSensors(sensorsRes.data as Sensor[]);
        if (alertsRes.data) setAlerts(alertsRes.data as Alert[]);
        if (metricsRes.data) setMetrics(metricsRes.data);

        // Get latest reading for each sensor
        if (sensorsRes.data) {
          const readingsMap = new Map<string, SensorReading>();
          for (const sensor of sensorsRes.data) {
            const { data } = await supabase
              .from('sensor_readings')
              .select('*')
              .eq('sensor_id', sensor.id)
              .order('recorded_at', { ascending: false })
              .limit(1)
              .single();
            
            if (data) {
              readingsMap.set(sensor.id, data);
            }
          }
          setLatestReadings(readingsMap);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching initial data:', error);
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  // Real-time subscriptions
  useEffect(() => {
    const readingsChannel = supabase
      .channel('sensor-readings')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'sensor_readings' },
        (payload) => {
          const newReading = payload.new as SensorReading;
          setLatestReadings(prev => {
            const updated = new Map(prev);
            updated.set(newReading.sensor_id, newReading);
            return updated;
          });
        }
      )
      .subscribe();

    const alertsChannel = supabase
      .channel('alerts')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'alerts' },
        (payload) => {
          const newAlert = payload.new as Alert;
          setAlerts(prev => [newAlert, ...prev].slice(0, 50));
        }
      )
      .subscribe();

    const metricsChannel = supabase
      .channel('city-metrics')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'city_metrics' },
        (payload) => {
          const updatedMetric = payload.new as CityMetric;
          setMetrics(prev => 
            prev.map(m => m.id === updatedMetric.id ? updatedMetric : m)
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(readingsChannel);
      supabase.removeChannel(alertsChannel);
      supabase.removeChannel(metricsChannel);
    };
  }, []);

  // Trigger simulation periodically
  useEffect(() => {
    const triggerSimulation = async () => {
      try {
        await supabase.functions.invoke('simulate-sensors');
      } catch (error) {
        console.error('Simulation error:', error);
      }
    };

    // Initial trigger
    triggerSimulation();

    // Run every 5 seconds
    const interval = setInterval(triggerSimulation, 5000);

    return () => clearInterval(interval);
  }, []);

  const getCityMetrics = (cityId: string) => {
    return metrics.filter(m => m.city_id === cityId);
  };

  const getCitySensors = (cityId: string) => {
    return sensors.filter(s => s.city_id === cityId);
  };

  const getCityAlerts = (cityId: string) => {
    return alerts.filter(a => a.city_id === cityId && !a.is_resolved);
  };

  return {
    cities,
    sensors,
    latestReadings,
    alerts,
    metrics,
    selectedCity,
    setSelectedCity,
    isLoading,
    getCityMetrics,
    getCitySensors,
    getCityAlerts
  };
};
