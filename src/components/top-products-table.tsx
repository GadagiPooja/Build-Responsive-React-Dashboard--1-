"use client";

import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

const products = [
  { name: 'ASOS Ridley High Waist', price: '$79.49', quantity: 82, amount: '$6,518.18' },
  { name: 'Marco Lightweight Shirt', price: '$128.50', quantity: 37, items: '$4,755.50' },
  { name: 'Half Sleeve Shirt', price: '$39.99', quantity: 64, amount: '$2,559.36' },
  { name: 'Lightweight Jacket', price: '$20.00', quantity: 184, amount: '$3,680.00' },
  { name: 'Marco Shoes', price: '$79.49', quantity: 64, amount: '$1,965.81' },
];

export function TopProductsTable() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.7, duration: 0.5 }}
    >
      <Card className="bg-card border-border p-6 h-80">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Top Selling Products</h3>
          
          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-medium">Name</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Price</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Quantity</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product, index) => (
                  <motion.tr
                    key={product.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.3 }}
                    className="border-border hover:bg-accent/50 transition-colors"
                  >
                    <TableCell className="text-foreground">{product.name}</TableCell>
                    <TableCell className="text-muted-foreground">{product.price}</TableCell>
                    <TableCell className="text-muted-foreground">{product.quantity}</TableCell>
                    <TableCell className="text-foreground font-medium">{product.amount}</TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}