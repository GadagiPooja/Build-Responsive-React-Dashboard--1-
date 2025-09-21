"use client";

import { motion } from "motion/react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { Card } from "./ui/card";

const data = [
  { month: 'Jan', projected: 15, actual: 18 },
  { month: 'Feb', projected: 20, actual: 22 },
  { month: 'Mar', projected: 25, actual: 24 },
  { month: 'Apr', projected: 30, actual: 28 },
  { month: 'May', projected: 28, actual: 32 },
  { month: 'Jun', projected: 35, actual: 38 },
];

export function BarChartWidget() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
    >
      <Card className="bg-card border-border p-6 h-80">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Projections vs Actuals</h3>
          
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  domain={[0, 40]}
                />
                <Bar 
                  dataKey="projected" 
                  fill="hsl(var(--chart-1))" 
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
                <Bar 
                  dataKey="actual" 
                  fill="hsl(var(--chart-2))" 
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-chart-1 rounded-full"></div>
              <span className="text-muted-foreground">Projected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
              <span className="text-muted-foreground">Actual</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}