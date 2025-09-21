"use client";

import { motion } from "motion/react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "./ui/card";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  index: number;
}

export function MetricCard({ title, value, change, isPositive, index }: MetricCardProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      <Card className="bg-card border-border p-6 hover:bg-accent/50 transition-all duration-300">
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex items-center justify-between">
            <motion.span 
              className="text-2xl font-semibold text-foreground"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2, duration: 0.3 }}
            >
              {value}
            </motion.span>
            <div className={`flex items-center gap-1 text-sm ${
              isPositive ? 'text-green-500' : 'text-red-500'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{change}</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}