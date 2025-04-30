
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Edit,
  Package,
  Plus,
  Search,
  Trash2
} from "lucide-react";

export function ProductList() {
  const products = [
    {
      id: "PRD001",
      name: "Notebook Dell Inspiron",
      sku: "NB-DELL-001",
      price: "R$ 3.599,90",
      stock: 12,
      category: "Eletrônicos",
      status: "Em estoque",
    },
    {
      id: "PRD002",
      name: "Monitor LG 24 polegadas",
      sku: "MN-LG-024",
      price: "R$ 899,90",
      stock: 8,
      category: "Periféricos",
      status: "Em estoque",
    },
    {
      id: "PRD003",
      name: "Teclado Mecânico Redragon",
      sku: "KB-RDG-001",
      price: "R$ 259,90",
      stock: 5,
      category: "Periféricos",
      status: "Estoque baixo",
    },
    {
      id: "PRD004",
      name: "Mouse sem fio Logitech",
      sku: "MS-LOG-001",
      price: "R$ 129,90",
      stock: 15,
      category: "Periféricos",
      status: "Em estoque",
    },
    {
      id: "PRD005",
      name: "Headset Gamer Razer",
      sku: "HS-RZR-001",
      price: "R$ 399,90",
      stock: 0,
      category: "Áudio",
      status: "Sem estoque",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle className="text-2xl">Produtos</CardTitle>
            <CardDescription>Gerencie seu catálogo de produtos e estoque</CardDescription>
          </div>
          <Button className="flex items-center gap-1 md:self-end">
            <Plus size={16} />
            <span>Novo Produto</span>
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar produtos..."
              className="pl-8"
            />
          </div>
          <select className="h-10 rounded-md border border-input bg-background px-3 py-2">
            <option value="">Todas as categorias</option>
            <option value="electronics">Eletrônicos</option>
            <option value="peripherals">Periféricos</option>
            <option value="audio">Áudio</option>
          </select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead className="hidden md:table-cell">SKU</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead className="hidden md:table-cell">Categoria</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{product.sku}</TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell className="hidden md:table-cell">{product.category}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={
                        product.status === "Em estoque" 
                          ? "bg-success/10 text-success border-success/20"
                          : product.status === "Estoque baixo"
                          ? "bg-warning/10 text-warning border-warning/20"
                          : "bg-destructive/10 text-destructive border-destructive/20"
                      }
                    >
                      {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
