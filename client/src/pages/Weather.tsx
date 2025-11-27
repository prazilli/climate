import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Cloud, Sun, CloudRain, Wind, Droplets, Search, MapPin, AlertTriangle, Key, Loader2 } from "lucide-react";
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

export default function Weather() {
  const [city, setCity] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const storedKey = localStorage.getItem("openweather_api_key");
    if (storedKey) setApiKey(storedKey);
  }, []);

  const handleSaveKey = (e: React.ChangeEvent<HTMLInputElement>) => {
    const key = e.target.value;
    setApiKey(key);
    localStorage.setItem("openweather_api_key", key);
  };

  const fetchWeatherData = async (cityName: string) => {
    if (!apiKey) {
      toast({
        title: "API Key Missing",
        description: "Please enter your OpenWeather API key to fetch real data.",
        variant: "destructive"
      });
      return null;
    }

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
        description: "Could not retrieve weather data. Please check the city name and your API key.",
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

  const getWeatherIcon = (condition: string) => {
    const c = condition.toLowerCase();
    if (c.includes("clear") || c.includes("sun")) return <Sun className="h-16 w-16 text-yellow-500" />;
    if (c.includes("cloud")) return <Cloud className="h-16 w-16 text-gray-400" />;
    if (c.includes("rain") || c.includes("drizzle")) return <CloudRain className="h-16 w-16 text-blue-400" />;
    if (c.includes("thunder") || c.includes("storm")) return <Wind className="h-16 w-16 text-slate-600" />;
    return <Sun className="h-16 w-16 text-orange-400" />;
  };

  return (
    <Layout>
      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Local Weather Forecast
        </h1>
        <p className="text-muted-foreground">
          Real-time weather data powered by OpenWeather API. Compare local conditions with global climate trends.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Search Section */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-card/40 backdrop-blur-md border-sidebar-border/50">
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>Enter your API Key and City</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground ml-1">OpenWeather API Key</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="password"
                      placeholder="Enter API Key" 
                      className="pl-9 bg-background/50 border-sidebar-border/50"
                      value={apiKey}
                      onChange={handleSaveKey}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground ml-1">City Name</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="e.g. London, Tokyo" 
                      className="pl-9 bg-background/50 border-sidebar-border/50"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Fetching...
                    </>
                  ) : "Get Forecast"}
                </Button>
              </form>

              <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-blue-400">API Key Required</p>
                    <p className="text-xs text-muted-foreground">
                      Get a free API key from <a href="https://openweathermap.org/api" target="_blank" rel="noreferrer" className="underline hover:text-foreground">openweathermap.org</a>. Your key is stored locally in your browser.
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
                <Card className="overflow-hidden border-none shadow-lg relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 z-0 transition-all duration-500 group-hover:scale-105" />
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
                        <p className="text-xl font-medium text-primary capitalize">{weather.condition}</p>
                      </div>
                      
                      <div className="flex flex-col items-center scale-110">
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
                    <Card key={i} className="bg-card/30 border-sidebar-border/50 text-center p-4 hover:bg-card/50 transition-colors">
                      <p className="text-sm font-medium text-muted-foreground mb-2">{day.day}</p>
                      <div className="flex justify-center mb-2">
                        {getWeatherIcon(day.condition)}
                      </div>
                      <p className="font-bold">{Math.round(day.temp)}°</p>
                      <p className="text-xs text-muted-foreground mt-1 truncate">{day.condition}</p>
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
                <h3 className="text-lg font-medium mb-2">Ready to Forecast</h3>
                <p className="text-muted-foreground max-w-xs">
                  Enter your OpenWeather API Key and a city name to see real-time climate data.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
