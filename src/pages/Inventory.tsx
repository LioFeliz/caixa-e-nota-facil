
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProductList } from "@/components/products/ProductList";

const Inventory = () => {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Estoque</h1>
      <div className="grid gap-6">
        <ProductList />
      </div>
    </DashboardLayout>
  );
};

export default Inventory;
