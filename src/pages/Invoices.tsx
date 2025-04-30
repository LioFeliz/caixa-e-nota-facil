
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { InvoiceForm } from "@/components/invoices/InvoiceForm";

const Invoices = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Notas Fiscais</h1>
      <InvoiceForm />
    </DashboardLayout>
  );
};

export default Invoices;
