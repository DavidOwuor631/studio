"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Waves, LayoutDashboard, Map as MapIcon, Bell, BarChart3, Settings, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Flood Map', href: '/map', icon: MapIcon },
  { name: 'Alerts', href: '/alerts', icon: Bell },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Admin', href: '/admin', icon: Settings },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border md:top-0 md:bottom-auto md:border-b md:border-t-0 md:h-16 flex items-center px-4 md:px-8 shadow-sm">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <div className="hidden md:flex items-center gap-2 mr-8">
          <div className="bg-primary p-1.5 rounded-lg">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <span className="font-headline font-bold text-xl text-primary tracking-tight">FloodGuard AI</span>
        </div>

        <div className="flex flex-1 justify-around md:justify-start md:gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-md transition-colors text-xs md:text-sm font-medium",
                  isActive 
                    ? "text-primary md:bg-primary/10" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 bg-secondary/20 px-3 py-1.5 rounded-full">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-secondary-foreground uppercase tracking-wider">Live System</span>
          </div>
        </div>
      </div>
    </nav>
  );
}