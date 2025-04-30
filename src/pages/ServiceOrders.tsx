
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ServiceOrderForm } from "@/components/service-orders/ServiceOrderForm";

const ServiceOrders = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Ordens de Serviço</h1>
      <ServiceOrderForm />
    </DashboardLayout>
  );
};

export default ServiceOrders;
