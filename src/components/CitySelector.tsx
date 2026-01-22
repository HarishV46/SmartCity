import { City } from '@/hooks/useCityData';
import { Card } from '@/components/ui/card';
import { MapPin, Users, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CitySelectorProps {
  cities: City[];
  selectedCity: City | null;
  onSelectCity: (city: City) => void;
}

const CitySelector = ({ cities, selectedCity, onSelectCity }: CitySelectorProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cities.map((city) => (
        <Card
          key={city.id}
          onClick={() => onSelectCity(city)}
          className={cn(
            "p-4 cursor-pointer transition-all duration-300 hover:scale-105",
            "bg-card/50 backdrop-blur-md border-primary/20",
            selectedCity?.id === city.id && "ring-2 ring-primary bg-primary/10"
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className={cn(
              "w-3 h-3 rounded-full animate-pulse",
              city.status === 'online' ? "bg-green-500" : 
              city.status === 'maintenance' ? "bg-yellow-500" : "bg-red-500"
            )} />
            <h3 className="font-semibold text-foreground">{city.name}</h3>
          </div>
          
          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{(city.population / 1000000).toFixed(2)}M</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{city.area_sq_km} km²</span>
            </div>
            <div className="flex items-center gap-1">
              <Activity className="w-3 h-3 text-primary" />
              <span className="text-primary capitalize">{city.status}</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default CitySelector;
