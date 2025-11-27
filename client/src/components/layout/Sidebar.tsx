import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Thermometer, 
  CloudFog, 
  Waves, 
  Droplets, 
  Settings,
  LineChart,
  Database
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Thermometer, label: "Temperature", href: "/temperature" },
  { icon: CloudFog, label: "CO2 Concentration", href: "/co2" },
  { icon: Waves, label: "Sea Level", href: "/sea-level" },
  { icon: Droplets, label: "Ocean pH", href: "/ocean-ph" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 border-r border-sidebar-border bg-sidebar flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3 border-b border-sidebar-border/50">
        <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
          <LineChart size={20} />
        </div>
        <span className="font-semibold text-lg tracking-tight">ClimateTrend</span>
      </div>

      <div className="px-4 py-6 flex-1 overflow-y-auto">
        <div className="space-y-1">
          <p className="px-2 text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider mb-2">
            Analytics
          </p>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                location === item.href 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" 
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}>
                <item.icon size={18} />
                {item.label}
              </a>
            </Link>
          ))}
        </div>

        <div className="mt-8 space-y-1">
          <p className="px-2 text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider mb-2">
            Data Source
          </p>
           <div className="px-3 py-2 rounded-md border border-sidebar-border/50 bg-sidebar-accent/20">
             <div className="flex items-center gap-2 mb-2 text-sidebar-foreground/90">
               <Database size={14} />
               <span className="text-xs font-medium">Local CSV Loaded</span>
             </div>
             <div className="text-[10px] text-sidebar-foreground/50 space-y-1">
               <p>• temperature-anomaly.csv</p>
               <p>• co2-concentration.csv</p>
               <p>• sea-level.csv</p>
             </div>
           </div>
        </div>
      </div>

      <div className="p-4 border-t border-sidebar-border/50">
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors">
          <Settings size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}
