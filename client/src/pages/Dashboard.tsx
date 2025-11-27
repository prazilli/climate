import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { temperatureData, co2Data, seaLevelData, metrics } from "@/lib/mockData";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  ReferenceLine
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Info } from "lucide-react";

function StatCard({ metric }: { metric: typeof metrics[0] }) {
  const isUp = metric.trend === 'up';
  return (
    <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50 shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 rounded-md bg-primary/10 text-primary ring-1 ring-primary/20">
            {metric.id === 'temp' && <span className="text-xl">🌡️</span>}
            {metric.id === 'co2' && <span className="text-xl">🏭</span>}
            {metric.id === 'sea' && <span className="text-xl">🌊</span>}
            {metric.id === 'ph' && <span className="text-xl">🧪</span>}
          </div>
          <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
            metric.id === 'ph' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-500'
          }`}>
            {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {metric.change}
          </div>
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-medium text-muted-foreground">{metric.label}</h3>
          <div className="text-2xl font-mono font-bold tracking-tight" style={{ color: metric.color }}>
            {metric.value}
          </div>
          <p className="text-xs text-muted-foreground/70 mt-2">{metric.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <Layout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Global Climate Overview</h1>
          <p className="text-muted-foreground">Real-time analysis of key climate indicators based on loaded datasets.</p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="2024">
            <SelectTrigger className="w-[140px] bg-card border-sidebar-border/50">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">Year: 2024</SelectItem>
              <SelectItem value="2023">Year: 2023</SelectItem>
              <SelectItem value="2022">Year: 2022</SelectItem>
            </SelectContent>
          </Select>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
            Download Report
          </button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((m) => (
          <StatCard key={m.id} metric={m} />
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Temperature Chart */}
        <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              Global Temperature Anomaly
              <Info size={14} className="text-muted-foreground cursor-help" />
            </CardTitle>
            <CardDescription>Land-Ocean Temperature Index (C)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={temperatureData}>
                  <defs>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(12 76% 61%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(12 76% 61%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `${value}°C`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--popover))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--popover-foreground))'
                    }}
                    itemStyle={{ color: 'hsl(12 76% 61%)' }}
                  />
                  <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(12 76% 61%)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorTemp)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* CO2 Chart */}
        <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              Atmospheric CO2 Concentration
              <Info size={14} className="text-muted-foreground cursor-help" />
            </CardTitle>
            <CardDescription>Mauna Loa Observatory (ppm)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={co2Data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    domain={['dataMin - 10', 'dataMax + 10']}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--popover))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--popover-foreground))'
                    }}
                    itemStyle={{ color: 'hsl(150 60% 45%)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(150 60% 45%)" 
                    strokeWidth={2} 
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

       {/* Sea Level Chart */}
       <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50 shadow-sm mb-6">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              Global Mean Sea Level Rise
              <Info size={14} className="text-muted-foreground cursor-help" />
            </CardTitle>
            <CardDescription>Variation (mm)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={seaLevelData}>
                  <defs>
                    <linearGradient id="colorSea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--popover))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--popover-foreground))'
                    }}
                    itemStyle={{ color: 'hsl(199 89% 48%)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(199 89% 48%)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorSea)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
    </Layout>
  );
}
