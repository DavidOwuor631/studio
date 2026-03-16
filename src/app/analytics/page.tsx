"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { rainfallHistory } from '@/app/lib/mock-data';
import { BarChart3, TrendingUp, Droplets, Activity, History } from 'lucide-react';

const riskDistributionData = [
  { name: 'Low Risk', value: 45, color: '#22c55e' },
  { name: 'Medium Risk', value: 30, color: '#eab308' },
  { name: 'High Risk', value: 25, color: '#ef4444' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-primary">Flood Data Analytics</h1>
        <p className="text-muted-foreground">Comprehensive historical and real-time data visualization</p>
      </header>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <Card className="shadow-sm border-t-4 border-t-primary">
           <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                 <Droplets className="w-5 h-5 text-primary" />
              </div>
              <div>
                 <p className="text-xs font-bold text-muted-foreground uppercase">Max Rainfall</p>
                 <p className="text-xl font-bold">40mm</p>
              </div>
           </CardContent>
         </Card>
         <Card className="shadow-sm border-t-4 border-t-secondary">
           <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-secondary/10 rounded-lg">
                 <TrendingUp className="w-5 h-5 text-secondary" />
              </div>
              <div>
                 <p className="text-xs font-bold text-muted-foreground uppercase">Risk Trend</p>
                 <p className="text-xl font-bold text-destructive">Rising</p>
              </div>
           </CardContent>
         </Card>
         <Card className="shadow-sm border-t-4 border-t-primary">
           <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                 <Activity className="w-5 h-5 text-primary" />
              </div>
              <div>
                 <p className="text-xs font-bold text-muted-foreground uppercase">Predictions Made</p>
                 <p className="text-xl font-bold">1,240</p>
              </div>
           </CardContent>
         </Card>
         <Card className="shadow-sm border-t-4 border-t-secondary">
           <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2 bg-secondary/10 rounded-lg">
                 <History className="w-5 h-5 text-secondary" />
              </div>
              <div>
                 <p className="text-xs font-bold text-muted-foreground uppercase">Hist. Accuracy</p>
                 <p className="text-xl font-bold">92%</p>
              </div>
           </CardContent>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Rainfall History Chart */}
        <Card className="lg:col-span-8 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Rainfall Intensity (Past 7 Days)
            </CardTitle>
            <CardDescription>Millimeters of rainfall recorded daily</CardDescription>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rainfallHistory}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2276BF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2276BF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBF2F6" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#888' }}
                  tickFormatter={(val) => val.split('-')[2]}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#888' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="level" 
                  stroke="#2276BF" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorLevel)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Distribution Chart */}
        <Card className="lg:col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Risk Distribution</CardTitle>
            <CardDescription>Active monitored zones by risk level</CardDescription>
          </CardHeader>
          <CardContent className="h-80 flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                   <Pie
                      data={riskDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                   >
                      {riskDistributionData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                   </Pie>
                   <Tooltip />
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold">142</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Total Zones</span>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}