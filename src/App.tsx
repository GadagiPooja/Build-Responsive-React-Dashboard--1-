"use client";

import { useState } from "react";
import { ThemeProvider } from "./components/theme-provider";
import { DashboardLayout } from "./components/dashboard-layout";
import { DashboardContent } from "./components/dashboard-content";
import { OrderListPage } from "./components/order-list-page";
import { NotificationsSidebar } from "./components/notifications-sidebar";

export default function App() {
  const [currentPage, setCurrentPage] = useState("ecommerce");

  const renderPage = () => {
    switch (currentPage) {
      case "orders":
        return <OrderListPage />;
      case "ecommerce":
      default:
        return <DashboardContent />;
    }
  };

  return (
    <ThemeProvider defaultTheme="dark" storageKey="dashboard-theme">
      <DashboardLayout currentPage={currentPage} onPageChange={setCurrentPage}>
        <div className="flex h-full">
          <div className="flex-1">
            {renderPage()}
          </div>
          {currentPage === "ecommerce" && <NotificationsSidebar />}
        </div>
      </DashboardLayout>
    </ThemeProvider>
  );
}