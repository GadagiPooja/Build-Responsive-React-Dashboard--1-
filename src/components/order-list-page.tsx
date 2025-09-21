"use client";

import { motion } from "motion/react";
import { Search, Filter, MoreHorizontal, Plus } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./ui/pagination";

const orders = [
  {
    id: "SCM#801",
    user: { name: "Natali Craig", avatar: "NC" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
    statusColor: "bg-blue-500"
  },
  {
    id: "SCM#802",
    user: { name: "Kate Morrison", avatar: "KM" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
    statusColor: "bg-green-500"
  },
  {
    id: "SCM#803",
    user: { name: "Drew Cano", avatar: "DC" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
    statusColor: "bg-yellow-500"
  },
  {
    id: "SCM#804",
    user: { name: "Orlando Diggs", avatar: "OD" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
    statusColor: "bg-green-500"
  },
  {
    id: "SCM#805",
    user: { name: "Andi Lane", avatar: "AL" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2024",
    status: "Rejected",
    statusColor: "bg-red-500"
  },
  {
    id: "SCM#806",
    user: { name: "Natali Craig", avatar: "NC" },
    project: "App Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
    statusColor: "bg-blue-500"
  },
  {
    id: "SCM#807",
    user: { name: "Kate Morrison", avatar: "KM" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
    statusColor: "bg-green-500"
  },
  {
    id: "SCM#808",
    user: { name: "Drew Cano", avatar: "DC" },
    project: "Client Project",
    address: "Washburn Avenue Ocala",
    date: "1 hour ago",
    status: "Approved",
    statusColor: "bg-green-500"
  },
  {
    id: "SCM#809",
    user: { name: "Orlando Diggs", avatar: "OD" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
    statusColor: "bg-green-500"
  },
  {
    id: "SCM#810",
    user: { name: "Andi Lane", avatar: "AL" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2024",
    status: "Rejected",
    statusColor: "bg-red-500"
  }
];

export function OrderListPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-2xl font-semibold text-foreground">Order List</h1>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Add New Order
        </Button>
      </motion.div>

      {/* Search and Filter Bar */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="flex items-center gap-4"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search..."
            className="pl-10 bg-input-background border-border"
          />
        </div>
        <Button variant="outline" className="border-border">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Card className="bg-card border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">Order ID</TableHead>
                <TableHead className="text-muted-foreground font-medium">User</TableHead>
                <TableHead className="text-muted-foreground font-medium">Project</TableHead>
                <TableHead className="text-muted-foreground font-medium">Address</TableHead>
                <TableHead className="text-muted-foreground font-medium">Date</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.05, duration: 0.3 }}
                  className="border-border hover:bg-accent/50 transition-colors"
                >
                  <TableCell className="font-medium text-foreground">{order.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          {order.user.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-foreground">{order.user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-foreground">{order.project}</TableCell>
                  <TableCell className="text-muted-foreground">{order.address}</TableCell>
                  <TableCell className="text-muted-foreground">{order.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${order.statusColor}`}></div>
                      <span className="text-foreground">{order.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </Card>
      </motion.div>

      {/* Pagination */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="flex justify-center"
      >
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" className="text-muted-foreground hover:text-foreground" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive className="bg-primary text-primary-foreground">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" className="text-muted-foreground hover:text-foreground">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" className="text-muted-foreground hover:text-foreground">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" className="text-muted-foreground hover:text-foreground">4</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" className="text-muted-foreground hover:text-foreground">5</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" className="text-muted-foreground hover:text-foreground" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </motion.div>
    </div>
  );
}