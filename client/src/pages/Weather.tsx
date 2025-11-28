import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Cloud, Sun, CloudRain, Wind, Droplets, Search, MapPin, Loader2, Thermometer, Calendar, Snowflake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  description: string;
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
  }>;
}

// --- Background Animation Components ---

const RainyBackground = () => {
  // Create an array of droplets
  const droplets = Array.from({ length: 100 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <style>
        {`
          @keyframes fall {
            0% { transform: translateY(-20px); opacity: 0; }
            10% { opacity: 1; }
            100% { transform: translateY(100vh); opacity: 0; }
          }
          .rain-droplet {
            position: absolute;
            top: -20px;
            width: 1px;
            height: 15px;
            background: rgba(96, 165, 250, 0.5);
            animation: fall linear infinite;
          }
        `}
      </style>
      {droplets.map((_, i) => (
        <div
          key={i}
          className="rain-droplet"
          style={{ 
            left: `${Math.random() * 100}%`,
            animationDuration: `${0.5 + Math.random() * 0.5}s`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

const CloudyBackground = () => {
  const clouds = Array.from({ length: 5 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {clouds.map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: -200, y: Math.random() * 300, opacity: 0 }}
          animate={{ 
            x: window.innerWidth + 200,
            opacity: [0, 0.2, 0.2, 0]
          }}
          transition={{ 
            duration: 20 + Math.random() * 20, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute"
        >
          <Cloud size={100 + Math.random() * 100} className="text-gray-400/20 blur-md" />
        </motion.div>
      ))}
    </div>
  );
};

const SunnyBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20"
      >
        <Sun size={300} className="text-yellow-500/10 blur-2xl" />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-20 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl"
      />
    </div>
  );
};

const SnowyBackground = () => {
  const snowflakes = Array.from({ length: 50 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {snowflakes.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: Math.random() * window.innerWidth, opacity: 0, rotate: 0 }}
          animate={{ 
            y: window.innerHeight + 20, 
            x: Math.random() * window.innerWidth + (Math.random() - 0.5) * 100,
            opacity: [0, 0.8, 0],
            rotate: 360
          }}
          transition={{ 
            duration: 5 + Math.random() * 5, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute top-0"
        >
          <Snowflake size={10 + Math.random() * 10} className="text-white/40" />
        </motion.div>
      ))}
    </div>
  );
};

const WeatherBackground = ({ condition, temp, humidity }: { condition: string, temp: number, humidity: number }) => {
  const c = condition.toLowerCase();
  
  // Condition-based Logic with Temperature Overrides
  
  // Snow: Explicit snow condition OR (freezing temp AND precipitation)
  const isPrecipitating = c.includes("rain") || c.includes("drizzle") || c.includes("storm");
  if (c.includes("snow") || (temp <= 0 && isPrecipitating)) {
    return <SnowyBackground />;
  }

  // Rain: Rain condition OR High Humidity (>70%)
  if (isPrecipitating || humidity > 70) {
    return <RainyBackground />;
  }

  // Clouds: Explicit cloud condition
  if (c.includes("cloud") || c.includes("overcast") || c.includes("mist") || c.includes("fog")) {
    return <CloudyBackground />;
  }

  // Sun/Clear: Explicit clear/sun condition
  if (c.includes("clear") || c.includes("sun")) {
    return <SunnyBackground />;
  }
  
  return null;
};

const TemperatureLabel = ({ temp }: { temp: number }) => {
  let label = "";
  let colorClass = "";

  if (temp < 18) {
    label = "Cold Weather";
    colorClass = "bg-blue-500/10 text-blue-500 border-blue-500/20";
  } else if (temp >= 18 && temp <= 30) {
    label = "Moderate Weather";
    colorClass = "bg-green-500/10 text-green-500 border-green-500/20";
  } else {
    label = "Hot Weather";
    colorClass = "bg-orange-500/10 text-orange-500 border-orange-500/20";
  }

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full border text-sm font-medium ${colorClass}`}>
      {label}
    </div>
  );
};

export default function Weather() {
  const [city, setCity] = useState("");
  // The API key is hardcoded as requested by the user for this specific mockup
  // In a production environment, this should be handled via a backend proxy or environment variable
  const apiKey = "b1b15e88fa797225412429c1c50c122a1"; 
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetchWeatherData = async (cityName: string) => {
    try {
      // Fetch Current Weather
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`
      );
      
      if (!currentRes.ok) throw new Error(currentRes.statusText);
      const currentData = await currentRes.json();

      // Fetch 5 Day Forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${apiKey}`
      );
      
      if (!forecastRes.ok) throw new Error(forecastRes.statusText);
      const forecastData = await forecastRes.json();

      // Process Forecast (take one reading per day, e.g., noon)
      const dailyForecast = forecastData.list
        .filter((reading: any) => reading.dt_txt.includes("12:00:00"))
        .slice(0, 5)
        .map((reading: any) => ({
          day: new Date(reading.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
          temp: reading.main.temp,
          condition: reading.weather[0].main
        }));

      return {
        city: currentData.name,
        temp: currentData.main.temp,
        condition: currentData.weather[0].main,
        humidity: currentData.main.humidity,
        windSpeed: currentData.wind.speed,
        description: `Current weather in ${currentData.name} is ${currentData.weather[0].description} with a temperature of ${currentData.main.temp}°C.`,
        forecast: dailyForecast
      };

    } catch (error) {
      console.error(error);
      toast({
        title: "Error Fetching Data",
        description: "Could not retrieve weather data. Please check the city name.",
        variant: "destructive"
      });
      return null;
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    const data = await fetchWeatherData(city);
    if (data) {
      setWeather(data);
    }
    setLoading(false);
  };

  const getWeatherIcon = (condition: string, className = "h-16 w-16") => {
    const c = condition.toLowerCase();
    if (c.includes("clear") || c.includes("sun")) return <Sun className={`${className} text-yellow-500`} />;
    if (c.includes("cloud")) return <Cloud className={`${className} text-gray-400`} />;
    if (c.includes("rain") || c.includes("drizzle")) return <CloudRain className={`${className} text-blue-400`} />;
    if (c.includes("thunder") || c.includes("storm")) return <Wind className={`${className} text-slate-600`} />;
    return <Sun className={`${className} text-orange-400`} />;
  };

  return (
    <Layout>
      {weather && <WeatherBackground condition={weather.condition} temp={weather.temp} humidity={weather.humidity} />}
      <div className="h-full flex flex-col gap-6 max-w-5xl mx-auto w-full relative z-10">
        <div className="flex-none animate-in fade-in slide-in-from-top-4 duration-500">
          <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
            Local Weather Forecast
          </h1>
          <p className="text-muted-foreground">
            Compare local conditions with global climate trends.
          </p>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
          {/* Search Section - Compact Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50 shadow-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-primary" />
                  Location Search
                </CardTitle>
                <CardDescription>Find your city</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="space-y-2">
                    <div className="relative group">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input 
                        placeholder="e.g. London, Tokyo" 
                        className="pl-9 bg-background/50 border-sidebar-border/50 focus:ring-primary/20 transition-all"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Scanning...
                      </>
                    ) : "Get Forecast"}
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            {/* Quick Info or Tips could go here */}
            <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
              <h4 className="font-medium text-primary text-sm mb-2 flex items-center gap-2">
                <Thermometer className="h-4 w-4" />
                Did you know?
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Local weather patterns are increasingly affected by global climate shifts. Monitor extreme deviations from seasonal norms.
              </p>
            </div>
          </div>

          {/* Weather Display Section */}
          <div className="lg:col-span-8 flex flex-col min-h-0">
            <AnimatePresence mode="wait">
              {weather ? (
                <motion.div
                  key="weather-result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className="space-y-6 h-full flex flex-col"
                >
                  {/* Current Weather Card - Hero */}
                  <Card className="flex-none overflow-hidden border-none shadow-2xl relative group bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-0 transition-all duration-500 group-hover:opacity-70" />
                    <div className="absolute -right-10 -top-10 h-64 w-64 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-700" />
                    
                    <CardContent className="p-8 relative z-10">
                      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="text-center md:text-left space-y-1">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-muted-foreground mb-2 backdrop-blur-sm">
                            <MapPin className="h-3.5 w-3.5 text-primary" />
                            {weather.city}
                          </div>
                          <div className="flex items-start gap-2 justify-center md:justify-start">
                            <h2 className="text-7xl font-bold tracking-tighter text-foreground bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60">
                              {Math.round(weather.temp)}°
                            </h2>
                          </div>
                          <div className="flex flex-col gap-2 items-center md:items-start">
                            <p className="text-xl font-medium text-primary capitalize flex items-center gap-2 justify-center md:justify-start">
                              {weather.condition}
                            </p>
                            <TemperatureLabel temp={weather.temp} />
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-center scale-125 drop-shadow-2xl animate-in zoom-in duration-700">
                           {getWeatherIcon(weather.condition, "h-24 w-24")}
                        </div>

                        <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
                          <div className="p-4 rounded-2xl bg-background/30 backdrop-blur-md border border-white/10 hover:bg-background/40 transition-colors">
                            <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                              <Droplets className="h-4 w-4 text-blue-400" />
                              <span className="text-[10px] font-bold tracking-wider uppercase">Humidity</span>
                            </div>
                            <p className="text-2xl font-bold">{weather.humidity}%</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-background/30 backdrop-blur-md border border-white/10 hover:bg-background/40 transition-colors">
                            <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                              <Wind className="h-4 w-4 text-slate-400" />
                              <span className="text-[10px] font-bold tracking-wider uppercase">Wind</span>
                            </div>
                            <p className="text-2xl font-bold">{weather.windSpeed} <span className="text-sm font-normal text-muted-foreground">km/h</span></p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Forecast Section */}
                  <div className="flex-1 min-h-0 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <h3 className="text-sm font-medium">5-Day Outlook</h3>
                    </div>
                    <div className="grid grid-cols-5 gap-3 h-full">
                      {weather.forecast.map((day, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Card className="h-full flex flex-col items-center justify-between p-4 bg-card/30 border-sidebar-border/50 hover:bg-card/50 hover:border-primary/30 transition-all cursor-default group">
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{day.day}</p>
                            <div className="my-2 transform group-hover:scale-110 transition-transform duration-300">
                              {getWeatherIcon(day.condition, "h-8 w-8")}
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-lg">{Math.round(day.temp)}°</p>
                              <p className="text-[10px] text-muted-foreground capitalize opacity-0 group-hover:opacity-100 transition-opacity -mt-1 absolute bottom-2 left-0 right-0">{day.condition}</p>
                            </div>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-sidebar-border/30 rounded-3xl bg-card/10"
                >
                  <div className="h-24 w-24 rounded-full bg-primary/5 flex items-center justify-center mb-6 animate-pulse">
                    <Cloud className="h-12 w-12 text-primary/40" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Ready to Forecast</h3>
                  <p className="text-muted-foreground max-w-xs mx-auto mb-8">
                    Enter a city name to verify local weather conditions against global models.
                  </p>
                  <div className="flex gap-2 text-xs text-muted-foreground">
                    <span className="px-2 py-1 rounded-md bg-secondary/50">Tokyo</span>
                    <span className="px-2 py-1 rounded-md bg-secondary/50">New York</span>
                    <span className="px-2 py-1 rounded-md bg-secondary/50">London</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Layout>
  );
}
