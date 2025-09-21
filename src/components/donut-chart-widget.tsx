"use client";

import { motion } from "motion/react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card } from "./ui/card";

const data = [
  { name: 'Direct', value: 38.6, color: 'hsl(var(--chart-2))' },
  { name: 'Affiliate', value: 22.5, color: 'hsl(var(--chart-3))' },
  { name: 'Sponsored', value: 30.8, color: 'hsl(var(--chart-4))' },
  { name: 'E-mail', value: 8.1, color: 'hsl(var(--chart-5))' },
];

const totalSales = data.reduce((sum, item) => sum + item.value, 0);

export function DonutChartWidget() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <Card className="bg-card border-border p-6 h-80">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Total Sales</h3>
          
          <div className="flex items-center justify-between">
            <div className="relative w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-xl font-semibold text-foreground">{totalSales}%</div>
                </div>
              </div>
            </div>

            <div className="space-y-3 flex-1 ml-6">
              {data.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm text-foreground">{item.value}%</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">• Direct</span>
              <span className="text-foreground">$300.56</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">• Affiliate</span>
              <span className="text-foreground">$135.18</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">• Sponsored</span>
              <span className="text-foreground">$154.02</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">• E-mail</span>
              <span className="text-foreground">$48.96</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}