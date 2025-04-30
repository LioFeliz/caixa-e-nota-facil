
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { POS as POSComponent } from "@/components/pos/POS";

const POS = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Caixa</h1>
      <POSComponent />
    </DashboardLayout>
  );
};

export default POS;
