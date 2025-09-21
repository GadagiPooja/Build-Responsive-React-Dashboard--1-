"use client";

import { motion } from "motion/react";
import { 
  Bell, 
  Search, 
  Settings, 
  Moon, 
  Sun, 
  User,
  ChevronDown,
  Grid3X3,
  BarChart3,
  FolderOpen,
  GraduationCap,
  UserCircle,
  CreditCard,
  Building,
  FileText,
  Rss,
  Users,
  ShoppingCart
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useTheme } from "./theme-provider";

const sidebarItems = [
  { icon: Grid3X3, label: "Dashboards", hasSubmenu: true, isActive: false },
  { icon: BarChart3, label: "Default", hasSubmenu: false, isActive: false, isSubItem: true, page: "dashboard" },
  { icon: BarChart3, label: "eCommerce", hasSubmenu: false, isActive: true, isSubItem: true, page: "ecommerce" },
  { icon: FolderOpen, label: "Projects", hasSubmenu: false, isActive: false, isSubItem: true, page: "projects" },
  { icon: GraduationCap, label: "Online Courses", hasSubmenu: false, isActive: false, isSubItem: true, page: "courses" },
  { icon: UserCircle, label: "User Profile", hasSubmenu: true, isActive: false },
  { icon: CreditCard, label: "Account", hasSubmenu: false, isActive: false, page: "account" },
  { icon: Building, label: "Corporate", hasSubmenu: false, isActive: false, page: "corporate" },
  { icon: FileText, label: "Blog", hasSubmenu: false, isActive: false, page: "blog" },
  { icon: Rss, label: "Social", hasSubmenu: false, isActive: false, page: "social" },
  { icon: ShoppingCart, label: "Order List", hasSubmenu: false, isActive: false, page: "orders" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function DashboardLayout({ children, currentPage, onPageChange }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const getCurrentBreadcrumb = () => {
    const currentItem = sidebarItems.find(item => item.page === currentPage);
    return currentItem ? currentItem.label : "Dashboard";
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Left Sidebar */}
      <motion.aside 
        className={`bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-4">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <span className="font-bold text-sidebar-primary-foreground">B</span>
            </div>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span className="font-semibold text-sidebar-foreground">ByAura</span>
              </motion.div>
            )}
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {sidebarItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer
                  ${(item.page === currentPage || (currentPage === "ecommerce" && item.label === "eCommerce")) 
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground border border-sidebar-primary/30' 
                    : 'hover:bg-sidebar-accent/50 text-sidebar-foreground hover:text-sidebar-accent-foreground'
                  }
                  ${item.isSubItem ? 'ml-4' : ''}
                `}
                onClick={() => item.page && onPageChange(item.page)}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    {item.hasSubmenu && <ChevronDown className="w-4 h-4" />}
                  </>
                )}
              </motion.div>
            ))}
          </nav>
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <motion.header 
          className="bg-background border-b border-border px-6 py-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <nav className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Dashboards</span>
                <span className="text-muted-foreground">/</span>
                <span className="text-foreground">{getCurrentBreadcrumb()}</span>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search..."
                  className="w-64 pl-10 bg-input-background border-border text-foreground placeholder-muted-foreground"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground">⌘K</span>
              </div>
              
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full"></span>
              </Button>
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}