import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { temperatureData } from "@/lib/mockData";
import { 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from "recharts";
import { motion } from "framer-motion";

export default function Temperature() {
  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Global Temperature Analysis
        </h1>
        <p className="text-muted-foreground">Detailed breakdown of land-ocean temperature index anomalies relative to 1951-1980 base period.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="h-full bg-card/40 backdrop-blur-md border-sidebar-border/50 shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Annual Anomalies & Smoothing</CardTitle>
              <CardDescription>Combined bar (annual) and Lowess smoothing (trend)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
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
                      label={{ value: 'Anomaly (°C)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--popover))', 
                        borderColor: 'hsl(var(--border))',
                        borderRadius: '8px',
                        color: 'hsl(var(--popover-foreground))',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
                      }}
                    />
                    <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" />
                    <Bar 
                      dataKey="value" 
                      name="Annual Mean" 
                      fill="hsl(var(--foreground))" 
                      opacity={0.2} 
                      barSize={4} 
                      radius={[2, 2, 0, 0]}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="smoothed" 
                      name="Lowess Smoothing" 
                      stroke="hsl(12 76% 61%)" 
                      strokeWidth={3} 
                      dot={false}
                      animationDuration={2000}
                    />
                    <Legend />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50 hover:border-orange-500/30 transition-colors duration-300">
            <CardHeader>
              <CardTitle>Key Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Warmest Year on Record</p>
                <p className="text-2xl font-mono font-bold text-foreground">2023 (+1.18°C)</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rate of Change (since 1980)</p>
                <p className="text-2xl font-mono font-bold text-orange-500">+0.18°C / decade</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Data source: GISTEMP Team, 2024: GISS Surface Temperature Analysis (GISTEMP), version 4.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50">
            <CardHeader>
              <CardTitle>Monthly Variances</CardTitle>
              <CardDescription>Seasonal deviation analysis</CardDescription>
            </CardHeader>
            <CardContent>
               {/* Mock heatmap visual */}
               <div className="grid grid-cols-12 gap-1 h-32">
                 {Array.from({ length: 48 }).map((_, i) => (
                   <motion.div 
                    key={i} 
                    className="rounded-sm hover:scale-110 transition-transform cursor-crosshair" 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 + Math.random() * 0.7 }}
                    transition={{ delay: i * 0.01 }}
                    style={{ 
                      backgroundColor: Math.random() > 0.5 ? 'hsl(12 76% 61%)' : 'hsl(199 89% 48%)' 
                    }}
                   />
                 ))}
               </div>
               <p className="text-xs text-center mt-2 text-muted-foreground">Jan - Dec (Last 4 Years)</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
