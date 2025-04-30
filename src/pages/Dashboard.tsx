
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardCards } from "@/components/dashboard/DashboardCards";
import { RecentSales } from "@/components/dashboard/RecentSales";

const Dashboard = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid gap-6">
        <DashboardCards />
        <RecentSales />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
