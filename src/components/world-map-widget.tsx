"use client";

import { motion } from "motion/react";
import { Card } from "./ui/card";

const locations = [
  { name: 'New York', percentage: '72%' },
  { name: 'San Francisco', percentage: '39%' },
  { name: 'Sydney', percentage: '25%' },
  { name: 'Singapore', percentage: '61%' },
];

export function WorldMapWidget() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <Card className="bg-card border-border p-6 h-80">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Revenue by Location</h3>
          
          <div className="flex items-center justify-between h-48">
            {/* Simple world map representation */}
            <div className="relative w-2/3 h-full bg-muted/20 rounded-lg overflow-hidden">
              <svg
                viewBox="0 0 400 200"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simplified world map outline */}
                <path
                  d="M50 80 Q80 60 120 70 Q160 60 200 80 Q240 70 280 80 Q320 70 350 90 L350 140 Q320 130 280 140 Q240 130 200 140 Q160 130 120 140 Q80 130 50 120 Z"
                  fill="hsl(var(--muted))"
                  stroke="hsl(var(--border))"
                  strokeWidth="1"
                />
                
                {/* Location dots */}
                <motion.circle
                  cx="100"
                  cy="95"
                  r="4"
                  fill="hsl(var(--chart-2))"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, duration: 0.3 }}
                />
                <motion.circle
                  cx="80"
                  cy="105"
                  r="3"
                  fill="hsl(var(--chart-3))"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.1, duration: 0.3 }}
                />
                <motion.circle
                  cx="300"
                  cy="130"
                  r="3"
                  fill="hsl(var(--chart-5))"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.3 }}
                />
                <motion.circle
                  cx="270"
                  cy="110"
                  r="4"
                  fill="hsl(var(--chart-4))"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.3, duration: 0.3 }}
                />
                
                {/* Pulsing effect for active locations */}
                <motion.circle
                  cx="100"
                  cy="95"
                  r="8"
                  fill="hsl(var(--chart-2))"
                  opacity="0.3"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </svg>
            </div>

            <div className="w-1/3 space-y-3 pl-4">
              {locations.map((location, index) => (
                <motion.div
                  key={location.name}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-muted-foreground">{location.name}</span>
                  <span className="text-sm text-foreground font-medium">{location.percentage}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}