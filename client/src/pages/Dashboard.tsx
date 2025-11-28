import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { ArrowUpRight, ArrowDownRight, Info, Download } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

function StatCard({ metric }: { metric: typeof metrics[0] }) {
  const isUp = metric.trend === 'up';
  return (
    <motion.div variants={itemVariants}>
      <Card className="group relative overflow-hidden bg-card/40 backdrop-blur-md border-sidebar-border/50 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, ${metric.color}10 0%, transparent 70%)`
          }}
        />
        <CardContent className="p-4 relative z-10">
          <div className="flex justify-between items-start mb-2">
            <div className="p-1.5 rounded-md bg-primary/10 text-primary ring-1 ring-primary/20 group-hover:ring-primary/40 transition-all">
              {metric.id === 'temp' && <span className="text-lg">🌡️</span>}
              {metric.id === 'co2' && <span className="text-lg">🏭</span>}
              {metric.id === 'sea' && <span className="text-lg">🌊</span>}
              {metric.id === 'ph' && <span className="text-lg">🧪</span>}
            </div>
            <div className={`flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full transition-colors ${
              metric.id === 'ph' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-500'
            }`}>
              {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
              {metric.change}
            </div>
          </div>
          <div className="space-y-0.5">
            <h3 className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{metric.label}</h3>
            <div className="text-xl font-mono font-bold tracking-tight" style={{ color: metric.color }}>
              {metric.value}
            </div>
            <p className="text-[10px] text-muted-foreground/70">{metric.description}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Dashboard() {
  const { toast } = useToast();

  const handleDownload = () => {
    // Mock CSV generation
    const headers = ["Metric", "Value", "Change", "Trend"];
    const rows = metrics.map(m => [m.label, m.value, m.change, m.trend]);
    
    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "climate_report_2024.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Report Downloaded",
      description: "The climate summary report has been saved to your device.",
      duration: 3000,
    });
  };

  return (
    <Layout>
      <div className="h-full flex flex-col gap-4">
        {/* Header - Compact */}
        <div className="flex-none flex items-center justify-between">
          <div className="animate-in fade-in slide-in-from-left-4 duration-700">
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Global Climate Overview
            </h1>
            <p className="text-sm text-muted-foreground max-w-2xl hidden md:block">
              Real-time analysis of key climate indicators.
            </p>
          </div>
          <div className="flex gap-3 animate-in fade-in slide-in-from-right-4 duration-700">
            <button 
              onClick={handleDownload}
              className="group flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95"
            >
              <Download size={14} className="transition-transform group-hover:-translate-y-0.5" />
              Download Report
            </button>
          </div>
        </div>

        {/* Key Metrics Grid - Compact */}
        <motion.div 
          className="flex-none grid grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {metrics.map((m) => (
            <StatCard key={m.id} metric={m} />
          ))}
        </motion.div>

        {/* Main Charts Grid - Fills remaining space */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 grid-rows-2 gap-4 pb-2">
          {/* Temperature Chart */}
          <motion.div 
            className="h-full min-h-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="h-full flex flex-col bg-card/40 backdrop-blur-md border-sidebar-border/50 shadow-sm hover:shadow-md transition-all duration-300">
              <CardHeader className="flex-none py-3 px-4">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  Global Temperature Anomaly
                  <Info size={12} className="text-muted-foreground cursor-help" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 min-h-0 p-4 pt-0">
                <div className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={temperatureData}>
                      <defs>
                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(12 76% 61%)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(12 76% 61%)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
                      <XAxis 
                        dataKey="year" 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(value) => `${value}°`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--popover-foreground))',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                          fontSize: '12px'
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
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* CO2 Chart */}
          <motion.div
            className="h-full min-h-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Card className="h-full flex flex-col bg-card/40 backdrop-blur-md border-sidebar-border/50 shadow-sm hover:shadow-md transition-all duration-300">
              <CardHeader className="flex-none py-3 px-4">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  Atmospheric CO2
                  <Info size={12} className="text-muted-foreground cursor-help" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 min-h-0 p-4 pt-0">
                <div className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={co2Data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
                      <XAxis 
                        dataKey="year" 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={['dataMin - 10', 'dataMax + 10']}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--popover-foreground))',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                          fontSize: '12px'
                        }}
                        itemStyle={{ color: 'hsl(150 60% 45%)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="hsl(150 60% 45%)" 
                        strokeWidth={3} 
                        dot={false}
                        animationDuration={2000}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sea Level Chart - Spans full width on bottom row */}
          <motion.div
            className="h-full min-h-0 col-span-1 md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Card className="h-full flex flex-col bg-card/40 backdrop-blur-md border-sidebar-border/50 shadow-sm hover:shadow-md transition-all duration-300">
              <CardHeader className="flex-none py-3 px-4">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  Global Mean Sea Level Rise
                  <Info size={12} className="text-muted-foreground cursor-help" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 min-h-0 p-4 pt-0">
                <div className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={seaLevelData}>
                      <defs>
                        <linearGradient id="colorSea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
                      <XAxis 
                        dataKey="year" 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--popover-foreground))',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                          fontSize: '12px'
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
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}