"use client";

import { motion } from "motion/react";
import { MetricCard } from "./metric-card";
import { BarChartWidget } from "./bar-chart-widget";
import { LineChartWidget } from "./line-chart-widget";
import { DonutChartWidget } from "./donut-chart-widget";
import { TopProductsTable } from "./top-products-table";
import { WorldMapWidget } from "./world-map-widget";

const metrics = [
  { title: 'Customers', value: '3,781', change: '+11.01%', isPositive: true },
  { title: 'Orders', value: '1,219', change: '-0.03%', isPositive: false },
  { title: 'Revenue', value: '$695', change: '+15.03%', isPositive: true },
  { title: 'Growth', value: '30.1%', change: '+6.08%', isPositive: true },
];

export function DashboardContent() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-semibold text-foreground mb-1">eCommerce</h1>
      </motion.div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            isPositive={metric.isPositive}
            index={index}
          />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChartWidget />
        <WorldMapWidget />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LineChartWidget />
        </div>
        <TopProductsTable />
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-1">
          {/* Placeholder for additional chart if needed */}
        </div>
        <DonutChartWidget />
      </div>
    </div>
  );
}