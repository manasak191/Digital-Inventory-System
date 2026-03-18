import React from "react";

import StockSummary from "../components/dashboard/StockSummary";
import LowStockAlerts from "../components/dashboard/LowStockAlerts";
import RecentTransactions from "../components/dashboard/RecentTransactions";

function Dashboard() {
  return (
    <div>

      <h2>Dashboard</h2>

      <StockSummary />

      <LowStockAlerts />

      <RecentTransactions />

    </div>
  );
}

export default Dashboard;