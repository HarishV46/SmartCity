import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Activity, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";
import HistoricalTrendsChart from "./HistoricalTrendsChart";
import PredictiveAnalytics from "./PredictiveAnalytics";

const trafficData = [
  { time: "00:00", flow: 1200, predicted: 1150 },
  { time: "04:00", flow: 800, predicted: 850 },
  { time: "08:00", flow: 4500, predicted: 4200 },
  { time: "12:00", flow: 3200, predicted: 3400 },
  { time: "16:00", flow: 4800, predicted: 4600 },
  { time: "20:00", flow: 2800, predicted: 2900 },
  { time: "23:00", flow: 1500, predicted: 1400 },
];

const energyData = [
  { name: "Mon", consumption: 4200, renewable: 1800 },
  { name: "Tue", consumption: 3800, renewable: 1600 },
  { name: "Wed", consumption: 4100, renewable: 2100 },
  { name: "Thu", consumption: 3900, renewable: 1900 },
  { name: "Fri", consumption: 4300, renewable: 2200 },
  { name: "Sat", consumption: 3200, renewable: 1500 },
  { name: "Sun", consumption: 2800, renewable: 1300 },
];

const resourceAllocation = [
  { name: "Transportation", value: 32, color: "hsl(187, 100%, 50%)" },
  { name: "Energy", value: 28, color: "hsl(280, 100%, 65%)" },
  { name: "Water", value: 18, color: "hsl(220, 100%, 60%)" },
  { name: "Safety", value: 12, color: "hsl(120, 70%, 45%)" },
  { name: "Other", value: 10, color: "hsl(0, 0%, 40%)" },
];

const alerts = [
  { id: 1, type: "warning", message: "Traffic congestion predicted in District 7", time: "2 min ago" },
  { id: 2, type: "success", message: "Energy grid optimized - 12% efficiency gain", time: "15 min ago" },
  { id: 3, type: "warning", message: "Air quality below threshold in Zone B", time: "32 min ago" },
  { id: 4, type: "success", message: "Emergency response time improved 18%", time: "1 hr ago" },
];

const AnalyticsDashboard = () => {
  return (
    <section id="analytics" className="py-24 relative">
      <div className="absolute inset-0 mesh-bg" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/30 mb-6">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">Live Analytics</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Real-Time </span>
            <span className="gradient-text">Predictive Intelligence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Monitor city-wide metrics, predict future states, and make data-driven
            decisions with our advanced analytics engine.
          </p>
        </div>

        {/* Predictive Analytics - Full Width */}
        <div className="mb-8">
          <PredictiveAnalytics />
        </div>

        {/* Historical Trends Chart - Full Width */}
        <div className="mb-8">
          <HistoricalTrendsChart />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Traffic Flow Chart */}
          <Card variant="glass" className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                Traffic Flow Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="flowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(187, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(187, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 47%, 15%)" />
                  <XAxis dataKey="time" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(222, 47%, 10%)",
                      border: "1px solid hsl(187, 100%, 50%, 0.3)",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="flow"
                    stroke="hsl(187, 100%, 50%)"
                    fillOpacity={1}
                    fill="url(#flowGradient)"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="hsl(280, 100%, 65%)"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyan-400" />
                  <span className="text-muted-foreground">Actual Flow</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-purple-400" style={{ borderStyle: "dashed" }} />
                  <span className="text-muted-foreground">AI Prediction</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resource Allocation */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-lg">Resource Allocation</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={resourceAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {resourceAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(222, 47%, 10%)",
                      border: "1px solid hsl(187, 100%, 50%, 0.3)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {resourceAllocation.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="text-foreground font-medium ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Energy Consumption */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-lg">Energy Consumption</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={energyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 47%, 15%)" />
                  <XAxis dataKey="name" stroke="hsl(215, 20%, 55%)" fontSize={11} />
                  <YAxis stroke="hsl(215, 20%, 55%)" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(222, 47%, 10%)",
                      border: "1px solid hsl(187, 100%, 50%, 0.3)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="consumption" fill="hsl(220, 100%, 60%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="renewable" fill="hsl(120, 70%, 45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-blue-500" />
                  <span className="text-muted-foreground">Total</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-green-500" />
                  <span className="text-muted-foreground">Renewable</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Alerts */}
          <Card variant="glass" className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                System Alerts & Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border/50"
                  >
                    {alert.type === "warning" ? (
                      <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsDashboard;
