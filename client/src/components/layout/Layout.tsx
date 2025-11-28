import { Sidebar } from "./Sidebar";
import { Toaster } from "@/components/ui/toaster";
import bgImage from '@assets/generated_images/abstract_climate_data_visualization_background.png';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex font-sans text-foreground relative overflow-hidden">
       {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-5 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 flex w-full h-screen">
        <Sidebar />
        <main className="flex-1 overflow-hidden flex flex-col">
          <div className="container mx-auto p-4 h-full flex flex-col max-w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
