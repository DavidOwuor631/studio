"use client"

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  CloudRain, 
  Droplets, 
  Wind, 
  Thermometer, 
  Search, 
  AlertTriangle, 
  MapPin, 
  ArrowRight,
  Info,
  Waves,
  Bell
} from 'lucide-react';
import { mockWeatherData, mockRiskZones, mockAlerts } from '@/app/lib/mock-data';
import { floodRiskExplanation } from '@/ai/flows/flood-risk-explanation';
import { personalizedPreparednessGuidance } from '@/ai/flows/personalized-preparedness-guidance';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const [location, setLocation] = useState("Downtown Riverside");
  const [riskLevel, setRiskLevel] = useState<"Low" | "Medium" | "High">("High");
  const [aiExplanation, setAiExplanation] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  async function updatePrediction() {
    setIsLoading(true);
    try {
      // Simulate backend ML model call
      const risk: "Low" | "Medium" | "High" = "High";
      setRiskLevel(risk);

      const explanation = await floodRiskExplanation({
        riskLevel: risk,
        location: location,
        rainfallData: "Heavy Rainfall: 45mm expected over next 12 hours. River level at 85% capacity.",
        historicalFloodData: "Location flooded significantly in 2018 with similar rainfall patterns."
      });
      setAiExplanation(explanation.explanation);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    updatePrediction();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Flood Risk Overview</h1>
          <p className="text-muted-foreground flex items-center gap-2 mt-1">
            <MapPin className="w-4 h-4" />
            Monitoring: {location}
          </p>
        </div>
        <div className="flex items-center gap-2 max-w-sm w-full">
          <Input 
            placeholder="Search another location..." 
            className="bg-white shadow-sm"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <Button onClick={updatePrediction} disabled={isLoading}>
            {isLoading ? <Waves className="animate-spin h-4 w-4" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Risk Status Card */}
        <Card className="lg:col-span-8 overflow-hidden border-t-4 border-t-destructive shadow-md">
          <CardHeader className="bg-destructive/5 pb-2">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2 text-destructive">
                  <AlertTriangle className="w-6 h-6" />
                  {riskLevel} Risk Level Detected
                </CardTitle>
                <CardDescription className="text-destructive/80 font-medium">
                  Flash flood potential in the next 24-48 hours.
                </CardDescription>
              </div>
              <Badge variant="destructive" className="animate-pulse">Active Alert</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span>Confidence Level</span>
                  <span>88%</span>
                </div>
                <Progress value={88} className="h-2" />
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg border border-border">
                <h4 className="font-semibold flex items-center gap-2 mb-2 text-primary">
                  <Info className="w-4 h-4" />
                  AI Prediction Analysis
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isLoading ? "Generating real-time risk analysis..." : aiExplanation}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild className="rounded-full px-6">
                  <Link href="/alerts">
                    View Emergency Guidance
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-full px-6 border-primary text-primary hover:bg-primary/5" asChild>
                  <Link href="/map">View Danger Zones</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Current Weather Card */}
        <Card className="lg:col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Real-time Weather</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <CloudRain className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-bold">{mockWeatherData.current.temp}°C</div>
                  <div className="text-muted-foreground font-medium">{mockWeatherData.current.condition}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-accent/5 border border-accent/10">
                <Droplets className="w-5 h-5 text-accent mb-1" />
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Rainfall</span>
                <span className="font-bold text-sm">{mockWeatherData.current.rainfall}</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-accent/5 border border-accent/10">
                <Wind className="w-5 h-5 text-accent mb-1" />
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Wind</span>
                <span className="font-bold text-sm">{mockWeatherData.current.wind}</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-accent/5 border border-accent/10">
                <Thermometer className="w-5 h-5 text-accent mb-1" />
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Humidity</span>
                <span className="font-bold text-sm">{mockWeatherData.current.humidity}</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-accent/5 border border-accent/10">
                <Waves className="w-5 h-5 text-accent mb-1" />
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">River Level</span>
                <span className="font-bold text-sm">Critical</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts List */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2 px-1">
            <Bell className="w-5 h-5 text-primary" />
            Live Alert Log
          </h3>
          {mockAlerts.map((alert) => (
            <Card key={alert.id} className="border-l-4 border-l-destructive shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-destructive uppercase tracking-wide">{alert.type}</span>
                  <span className="text-[10px] text-muted-foreground">{alert.time}</span>
                </div>
                <h4 className="font-bold text-sm mb-1">{alert.title}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">{alert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Forecast / Data Cards */}
        <Card className="lg:col-span-8 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">48-Hour Forecast Prediction</CardTitle>
            <CardDescription>Machine learning analysis based on rainfall trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-2 md:gap-4">
              {mockWeatherData.forecast.map((f) => (
                <div key={f.day} className="flex flex-col items-center p-4 rounded-xl bg-muted/30 border border-transparent hover:border-primary/20 transition-all cursor-default">
                  <span className="text-xs font-bold text-muted-foreground mb-3">{f.day}</span>
                  <CloudRain className={cn("w-6 h-6 mb-2", f.rainChance > 80 ? "text-primary" : "text-muted-foreground")} />
                  <span className="font-bold text-lg">{f.temp}°</span>
                  <div className="mt-2 w-full h-1 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${f.rainChance}%` }} />
                  </div>
                  <span className="text-[10px] font-bold mt-1 text-primary">{f.rainChance}% Rain</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
