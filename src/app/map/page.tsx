"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Maximize2, 
  Minimize2, 
  Layers, 
  Navigation, 
  Search,
  AlertTriangle,
  Info,
  MapPin,
  Waves
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockRiskZones } from '@/app/lib/mock-data';

export default function FloodMapPage() {
  const [selectedZone, setSelectedZone] = useState<typeof mockRiskZones[0] | null>(null);

  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Interactive Flood Map</h1>
          <p className="text-muted-foreground">Real-time risk visualization for community responders</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="hidden md:flex gap-2">
            <Layers className="w-4 h-4" />
            Layers
          </Button>
          <Button variant="default" size="sm" className="gap-2">
            <Navigation className="w-4 h-4" />
            My Location
          </Button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-2">
          <Card className="shadow-sm">
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Map Legend</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-destructive risk-pulse shadow-lg shadow-destructive/20" />
                <span className="text-sm font-medium">High Risk (Evacuation Likely)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/20" />
                <span className="text-sm font-medium">Medium Risk (Be Vigilant)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-500 shadow-lg shadow-green-500/20" />
                <span className="text-sm font-medium">Low Risk (Normal Status)</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-t-2 border-primary">
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Search className="w-4 h-4 text-primary" />
                High Risk Zones
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 pt-0 space-y-1">
              {mockRiskZones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg transition-all border border-transparent",
                    selectedZone?.id === zone.id 
                      ? "bg-primary/10 border-primary/20 shadow-sm" 
                      : "hover:bg-muted"
                  )}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm">{zone.name}</span>
                    <Badge 
                      variant={zone.risk === 'High' ? 'destructive' : zone.risk === 'Medium' ? 'secondary' : 'outline'}
                      className="text-[10px] py-0 px-1"
                    >
                      {zone.risk}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                    <MapPin className="w-3 h-3" />
                    Population: {zone.population.toLocaleString()}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Map View */}
        <div className="lg:col-span-3 relative rounded-2xl overflow-hidden border bg-white shadow-inner map-container">
          {/* Live Map Embed */}
          <iframe 
            width="100%" 
            height="100%" 
            className="absolute inset-0 grayscale opacity-40 contrast-125 pointer-events-none"
            frameBorder="0" 
            scrolling="no" 
            src={`https://maps.google.com/maps?q=${selectedZone ? encodeURIComponent(selectedZone.name) : 'Riverside'}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          />

          {/* Simulated Overlay Markers */}
          {mockRiskZones.map((zone) => (
            <div 
              key={zone.id}
              className="absolute cursor-pointer transition-transform hover:scale-125 z-10"
              style={{ left: `${zone.coordinates.x}%`, top: `${zone.coordinates.y}%` }}
              onClick={() => setSelectedZone(zone)}
            >
              <div className={cn("relative group")}>
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-white",
                  zone.risk === 'High' ? "bg-destructive risk-pulse" : 
                  zone.risk === 'Medium' ? "bg-yellow-500" : "bg-green-500"
                )}>
                   <AlertTriangle className="w-3 h-3 text-white" />
                </div>
                
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
                  {zone.name}
                </div>
              </div>
            </div>
          ))}

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
            <Button size="icon" variant="secondary" className="shadow-md rounded-lg h-9 w-9">
              <Maximize2 className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="secondary" className="shadow-md rounded-lg h-9 w-9">
              <Minimize2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Floating Zone Details Panel */}
          {selectedZone && (
            <Card className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 shadow-2xl border-2 border-primary/20 animate-in fade-in slide-in-from-left-4 z-20">
              <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {selectedZone.name}
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setSelectedZone(null)} className="h-8 w-8 p-0">
                  <span className="sr-only">Close</span>
                  ×
                </Button>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted p-2 rounded">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">Risk Category</span>
                    <Badge 
                      variant={selectedZone.risk === 'High' ? 'destructive' : 'secondary'} 
                      className="mt-1"
                    >
                      {selectedZone.risk}
                    </Badge>
                  </div>
                  <div className="bg-muted p-2 rounded">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">Population</span>
                    <span className="text-sm font-bold">{selectedZone.population.toLocaleString()}</span>
                  </div>
                </div>
                <div className="bg-primary/5 p-3 rounded-lg border border-primary/10 flex items-start gap-3">
                  <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed text-primary-foreground/80">
                    Recommended action: Move heavy assets to upper floors and secure loose outdoor items. Evacuation shelter located 1.2km away at Central High School.
                  </p>
                </div>
                <Button className="w-full rounded-full bg-primary hover:bg-primary/90">Get Evacuation Route</Button>
              </CardContent>
            </Card>
          )}

          {/* Background Map Placeholder */}
          <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
             <Waves className="w-64 h-64 text-primary animate-pulse-slow" />
          </div>
        </div>
      </div>
    </div>
  );
}