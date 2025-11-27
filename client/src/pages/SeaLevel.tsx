import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { seaLevelData } from "@/lib/mockData";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from "recharts";
import { motion } from "framer-motion";

export default function SeaLevel() {
  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Sea Level Rise
        </h1>
        <p className="text-muted-foreground">Global Mean Sea Level (GMSL) variations derived from satellite altimetry.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50 mb-6 hover:border-blue-500/30 transition-all duration-300">
          <CardHeader>
            <CardTitle>Global Mean Sea Level</CardTitle>
            <CardDescription>Change in sea level (mm)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={seaLevelData}>
                  <defs>
                    <linearGradient id="colorSeaFull" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'Height (mm)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(199 89% 48%)" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorSeaFull)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Current Rate", value: "3.4 mm/yr", sub: "Accelerating trend", color: "text-primary" },
          { title: "Total Rise (1993-Present)", value: "103 mm", sub: "Satellite era record", color: "text-foreground" },
          { title: "Primary Driver", value: "Thermal Expansion", sub: "& Melting Ice Sheets", color: "text-foreground" }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
          >
            <Card className="h-full bg-card/40 backdrop-blur-md border-sidebar-border/50 hover:bg-card/60 transition-colors">
              <CardHeader>
                 <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-xl lg:text-2xl font-mono font-bold ${item.color}`}>{item.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Layout>
  );
}
