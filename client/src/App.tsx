import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Temperature from "@/pages/Temperature";
import CO2 from "@/pages/CO2";
import SeaLevel from "@/pages/SeaLevel";
import Ph from "@/pages/Ph";
import Weather from "@/pages/Weather";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/temperature" component={Temperature} />
      <Route path="/co2" component={CO2} />
      <Route path="/sea-level" component={SeaLevel} />
      <Route path="/ocean-ph" component={Ph} />
      <Route path="/weather" component={Weather} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
