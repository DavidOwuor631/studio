"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Settings, 
  Users, 
  Database, 
  CloudDownload, 
  PlusCircle,
  MoreVertical,
  CheckCircle,
  RefreshCw
} from 'lucide-react';
import { mockRiskZones } from '@/app/lib/mock-data';

export default function AdminPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Admin Control Panel</h1>
          <p className="text-muted-foreground">Manage system nodes, predictions, and community alerts</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="gap-2">
              <CloudDownload className="w-4 h-4" />
              Export Data
           </Button>
           <Button className="gap-2">
              <PlusCircle className="w-4 h-4" />
              New Prediction Node
           </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
             <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Community Stats
             </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm">Total Active Users</span>
                <span className="font-bold">24,500</span>
             </div>
             <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm">Active Responder Units</span>
                <span className="font-bold">120</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-sm">Avg. Notification Time</span>
                <span className="font-bold text-secondary">1.2s</span>
             </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
             <CardTitle className="text-lg flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                System Health
             </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm">Firestore Operations</span>
                <span className="text-green-500 font-bold flex items-center gap-1">
                   <CheckCircle className="w-3 h-3" /> Healthy
                </span>
             </div>
             <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm">ML Prediction Engine</span>
                <span className="text-green-500 font-bold flex items-center gap-1">
                   <CheckCircle className="w-3 h-3" /> Online
                </span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-sm">Weather API Connection</span>
                <span className="text-green-500 font-bold flex items-center gap-1">
                   <CheckCircle className="w-3 h-3" /> Active
                </span>
             </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
             <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Prediction Settings
             </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Auto-Alert Trigger</span>
                <Badge variant="secondary">Enabled</Badge>
             </div>
             <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Confidence Threshold</span>
                <Badge variant="outline">75%</Badge>
             </div>
             <Button variant="ghost" className="w-full text-xs text-primary font-bold">Configure Model Hyperparameters</Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md">
        <CardHeader className="flex flex-row items-center justify-between bg-muted/20">
          <div>
            <CardTitle>Monitored Zones & Predictions</CardTitle>
            <CardDescription>Recent prediction logs for all tracked geographical locations</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh Logs
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location Name</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRiskZones.map((zone) => (
                <TableRow key={zone.id}>
                  <TableCell className="font-bold">{zone.name}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={zone.risk === 'High' ? 'destructive' : zone.risk === 'Medium' ? 'secondary' : 'outline'}
                    >
                      {zone.risk}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: zone.risk === 'High' ? '88%' : '65%' }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{zone.risk === 'High' ? '88%' : '65%'}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">Today at 14:32</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}