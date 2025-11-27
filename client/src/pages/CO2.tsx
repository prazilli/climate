import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { co2Data, temperatureData } from "@/lib/mockData";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Legend
} from "recharts";
import { motion } from "framer-motion";

// Prepare correlation data
const correlationData = co2Data.map((co2, i) => {
  // Match roughly by year, assuming datasets align somewhat for the mock
  const temp = temperatureData.find(t => t.year === co2.year);
  return {
    year: co2.year,
    co2: co2.value,
    temp: temp ? temp.value : 0
  };
}).filter(d => d.temp !== 0);

export default function CO2() {
  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Atmospheric CO2 & Correlations
        </h1>
        <p className="text-muted-foreground">Analysis of carbon dioxide concentrations and their relationship with global temperature anomalies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="h-full bg-card/40 backdrop-blur-md border-sidebar-border/50 hover:border-green-500/30 transition-all duration-300">
            <CardHeader>
              <CardTitle>The Keeling Curve</CardTitle>
              <CardDescription>Atmospheric CO2 at Mauna Loa Observatory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={co2Data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
                    <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis domain={['auto', 'auto']} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'CO2 (ppm)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }}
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

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="h-full bg-card/40 backdrop-blur-md border-sidebar-border/50 hover:border-orange-500/30 transition-all duration-300">
            <CardHeader>
              <CardTitle>Correlation Analysis</CardTitle>
              <CardDescription>CO2 Concentration vs. Global Temperature Anomaly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                    <XAxis type="number" dataKey="co2" name="CO2" unit="ppm" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                    <YAxis type="number" dataKey="temp" name="Temperature" unit="°C" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }} />
                    <Scatter name="Correlation" data={correlationData} fill="hsl(12 76% 61%)" animationDuration={1500} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
