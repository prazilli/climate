import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Cloud, Sun, CloudRain, Wind, Droplets, Search, MapPin, AlertTriangle, Thermometer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

// Mock weather data generator
const generateWeather = (city: string) => {
  // Generate semi-deterministic data based on city name length/chars
  const seed = city.length + city.charCodeAt(0);
  const conditions = ["Sunny", "Cloudy", "Rainy", "Partly Cloudy", "Stormy"];
  const condition = conditions[seed % conditions.length];
  
  const baseTemp = 10 + (seed % 25); // 10-35°C
  const humidity = 40 + (seed % 50); // 40-90%
  const windSpeed = 5 + (seed % 25); // 5-30 km/h
  
  return {
    city: city,
    temp: baseTemp,
    condition,
    humidity,
    windSpeed,
    description: `Current weather in ${city} is ${condition.toLowerCase()} with a temperature of ${baseTemp}°C.`,
    forecast: Array.from({ length: 5 }).map((_, i) => ({
      day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][(new Date().getDay() + i + 1) % 7],
      temp: baseTemp + (Math.random() * 4 - 2), // Variation
      condition: conditions[(seed + i + 1) % conditions.length]
    }))
  };
};

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<ReturnType<typeof generateWeather> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      if (city.toLowerCase() === "error") {
        toast({
          title: "Error",
          description: "Could not find weather data for this location.",
          variant: "destructive"
        });
        setWeather(null);
      } else {
        setWeather(generateWeather(city));
      }
      setLoading(false);
    }, 800);
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny": return <Sun className="h-16 w-16 text-yellow-500" />;
      case "cloudy": return <Cloud className="h-16 w-16 text-gray-400" />;
      case "rainy": return <CloudRain className="h-16 w-16 text-blue-400" />;
      case "stormy": return <Wind className="h-16 w-16 text-slate-600" />;
      default: return <Sun className="h-16 w-16 text-orange-400" />;
    }
  };

  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Local Weather Forecast
        </h1>
        <p className="text-muted-foreground">
          Check real-time weather conditions and forecasts for any city to compare with global climate trends.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Search Section */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50">
            <CardHeader>
              <CardTitle>Location Search</CardTitle>
              <CardDescription>Enter a city name to fetch live data</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="e.g. London, Tokyo, New York" 
                    className="pl-9 bg-background/50 border-sidebar-border/50"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={loading}
                >
                  {loading ? "Fetching Data..." : "Get Forecast"}
                </Button>
              </form>

              <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-primary">Prototype Mode</p>
                    <p className="text-xs text-muted-foreground">
                      This feature is currently using simulated data for demonstration purposes. Connect a real Weather API for live updates.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weather Display Section */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {weather ? (
              <motion.div
                key="weather-result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Current Weather Card */}
                <Card className="overflow-hidden border-none shadow-lg relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 z-0" />
                  <CardContent className="p-8 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                      <div className="text-center md:text-left space-y-2">
                        <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span className="text-lg">{weather.city}</span>
                        </div>
                        <h2 className="text-6xl font-bold tracking-tighter text-foreground">
                          {Math.round(weather.temp)}°
                        </h2>
                        <p className="text-xl font-medium text-primary">{weather.condition}</p>
                      </div>
                      
                      <div className="flex flex-col items-center">
                         {getWeatherIcon(weather.condition)}
                      </div>

                      <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                        <div className="p-4 rounded-2xl bg-background/40 backdrop-blur-md border border-white/10">
                          <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                            <Droplets className="h-4 w-4" />
                            <span className="text-xs font-medium">HUMIDITY</span>
                          </div>
                          <p className="text-xl font-bold">{weather.humidity}%</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-background/40 backdrop-blur-md border border-white/10">
                          <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                            <Wind className="h-4 w-4" />
                            <span className="text-xs font-medium">WIND</span>
                          </div>
                          <p className="text-xl font-bold">{weather.windSpeed} km/h</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Forecast Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {weather.forecast.map((day, i) => (
                    <Card key={i} className="bg-card/30 border-sidebar-border/50 text-center p-4">
                      <p className="text-sm font-medium text-muted-foreground mb-2">{day.day}</p>
                      <div className="flex justify-center mb-2">
                        {day.condition.includes("Cloud") ? <Cloud className="h-6 w-6 text-gray-400" /> : 
                         day.condition.includes("Rain") ? <CloudRain className="h-6 w-6 text-blue-400" /> :
                         <Sun className="h-6 w-6 text-yellow-500" />}
                      </div>
                      <p className="font-bold">{Math.round(day.temp)}°</p>
                    </Card>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center min-h-[300px] text-center p-8 border-2 border-dashed border-sidebar-border/50 rounded-xl"
              >
                <div className="h-16 w-16 rounded-full bg-sidebar-accent/50 flex items-center justify-center mb-4">
                  <Cloud className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium mb-2">No City Selected</h3>
                <p className="text-muted-foreground max-w-xs">
                  Enter a city name in the search box to view the current weather report and 5-day forecast.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
