import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Thermometer, 
  CloudFog, 
  Waves, 
  Droplets, 
  LineChart,
  Database,
  CloudSun
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Thermometer, label: "Temperature", href: "/temperature" },
  { icon: CloudFog, label: "CO2 Concentration", href: "/co2" },
  { icon: Waves, label: "Sea Level", href: "/sea-level" },
  { icon: Droplets, label: "Ocean pH", href: "/ocean-ph" },
  { icon: CloudSun, label: "Weather Forecast", href: "/weather" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 border-r border-sidebar-border bg-sidebar/95 backdrop-blur-md flex flex-col h-screen sticky top-0 z-20">
      <div className="p-6 flex items-center gap-3 border-b border-sidebar-border/50">
        <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary animate-in zoom-in duration-500">
          <LineChart size={20} />
        </div>
        <span className="font-semibold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
          ClimateTrend
        </span>
      </div>

      <div className="px-4 py-6 flex-1 overflow-y-auto">
        <div className="space-y-1">
          <p className="px-2 text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider mb-2">
            Analytics
          </p>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group",
                location === item.href 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm translate-x-1" 
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground hover:translate-x-1"
              )}>
                <item.icon size={18} className={cn(
                  "transition-transform duration-300",
                  location === item.href ? "text-primary scale-110" : "group-hover:scale-110"
                )} />
                {item.label}
              </a>
            </Link>
          ))}
        </div>

        <div className="mt-8 space-y-1">
          <p className="px-2 text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider mb-2">
            Data Source
          </p>
           <div className="px-3 py-3 rounded-md border border-sidebar-border/50 bg-sidebar-accent/10 backdrop-blur-sm">
             <div className="flex items-center gap-2 mb-2 text-sidebar-foreground/90">
               <Database size={14} className="text-primary" />
               <span className="text-xs font-medium">Local CSV Loaded</span>
             </div>
             <div className="text-[10px] text-sidebar-foreground/50 space-y-1.5 pl-1">
               <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                  <p>temperature-anomaly.csv</p>
               </div>
               <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse delay-75" />
                  <p>co2-concentration.csv</p>
               </div>
               <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse delay-150" />
                  <p>sea-level.csv</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </aside>
  );
}
