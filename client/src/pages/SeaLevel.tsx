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

export default function SeaLevel() {
  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Sea Level Rise</h1>
        <p className="text-muted-foreground">Global Mean Sea Level (GMSL) variations derived from satellite altimetry.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50 mb-6">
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
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'Height (mm)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }} />
                <Area type="monotone" dataKey="value" stroke="hsl(199 89% 48%)" strokeWidth={3} fillOpacity={1} fill="url(#colorSeaFull)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50">
          <CardHeader>
             <CardTitle className="text-base">Current Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold text-primary">3.4 mm/yr</div>
            <p className="text-xs text-muted-foreground mt-1">Accelerating trend</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50">
          <CardHeader>
             <CardTitle className="text-base">Total Rise (1993-Present)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold text-foreground">103 mm</div>
            <p className="text-xs text-muted-foreground mt-1">Satellite era record</p>
          </CardContent>
        </Card>
         <Card className="bg-card/50 backdrop-blur-sm border-sidebar-border/50">
          <CardHeader>
             <CardTitle className="text-base">Primary Driver</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-medium text-foreground">Thermal Expansion</div>
            <p className="text-xs text-muted-foreground mt-1">& Melting Ice Sheets</p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
