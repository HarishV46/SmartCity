import { Alert, City } from '@/hooks/useCityData';
import { Card } from '@/components/ui/card';
import { AlertTriangle, AlertCircle, Info, XCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface AlertsFeedProps {
  alerts: Alert[];
  cities: City[];
}

const severityConfig = {
  low: {
    icon: Info,
    color: 'text-blue-400',
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/30'
  },
  medium: {
    icon: AlertCircle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/30'
  },
  high: {
    icon: AlertTriangle,
    color: 'text-orange-400',
    bg: 'bg-orange-500/20',
    border: 'border-orange-500/30'
  },
  critical: {
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/20',
    border: 'border-red-500/30'
  }
};

const AlertsFeed = ({ alerts, cities }: AlertsFeedProps) => {
  const getCityName = (cityId: string) => {
    return cities.find(c => c.id === cityId)?.name || 'Unknown';
  };

  const activeAlerts = alerts.filter(a => !a.is_resolved).slice(0, 10);

  return (
    <Card className="p-4 bg-card/50 backdrop-blur-md border-primary/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-primary" />
          Live Alerts
        </h3>
        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">
          {activeAlerts.length} Active
        </span>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {activeAlerts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No active alerts. All systems operational.
          </p>
        ) : (
          activeAlerts.map((alert, index) => {
            const config = severityConfig[alert.severity];
            const IconComponent = config.icon;

            return (
              <div
                key={alert.id}
                className={cn(
                  "p-3 rounded-lg border transition-all duration-300",
                  config.bg,
                  config.border,
                  index === 0 && "animate-pulse"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-3">
                  <IconComponent className={cn("w-5 h-5 mt-0.5", config.color)} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-xs font-medium uppercase", config.color)}>
                        {alert.severity}
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {getCityName(alert.city_id)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {alert.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {alert.message}
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(alert.created_at), { addSuffix: true })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
};

export default AlertsFeed;
