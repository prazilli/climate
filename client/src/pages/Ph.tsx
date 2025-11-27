import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { phData } from "@/lib/mockData";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from "recharts";
import { motion } from "framer-motion";

export default function Ph() {
  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Ocean Acidification
        </h1>
        <p className="text-muted-foreground">Monitoring the decline in ocean pH levels caused by uptake of carbon dioxide.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50 mb-6 hover:border-purple-500/30 transition-all duration-300">
          <CardHeader>
            <CardTitle>Surface Ocean pH</CardTitle>
            <CardDescription>Annual mean pH at Aloha Station</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={phData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.5} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis domain={[8.0, 8.12]} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'pH', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }} />
                  <ReferenceLine y={8.1} label="Pre-industrial avg" stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(280 65% 60%)" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: 'hsl(280 65% 60%)' }} 
                    animationDuration={2000}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="h-full bg-card/40 backdrop-blur-md border-sidebar-border/50">
            <CardHeader>
              <CardTitle>Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4 group">
                <div className="p-2 bg-red-500/10 rounded-lg text-red-500 mt-1 group-hover:bg-red-500/20 transition-colors">⚠️</div>
                <div>
                  <h4 className="font-medium group-hover:text-red-400 transition-colors">Calcification Risk</h4>
                  <p className="text-sm text-muted-foreground">Lower pH reduces carbonate ion saturation, making it harder for corals and mollusks to build shells.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500 mt-1 group-hover:bg-orange-500/20 transition-colors">📉</div>
                <div>
                  <h4 className="font-medium group-hover:text-orange-400 transition-colors">Ecosystem Disruption</h4>
                  <p className="text-sm text-muted-foreground">Changes in ocean chemistry threaten the base of the marine food web, affecting fisheries and biodiversity.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
