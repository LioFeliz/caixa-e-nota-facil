
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function RecentSales() {
  const sales = [
    {
      id: "#001",
      customer: "Maria Silva",
      items: 3,
      amount: "R$ 158,90",
      status: "Concluída",
      paymentMethod: "Cartão de Crédito",
      date: "Hoje, 14:32",
    },
    {
      id: "#002",
      customer: "João Santos",
      items: 1,
      amount: "R$ 45,00",
      status: "Concluída",
      paymentMethod: "Dinheiro",
      date: "Hoje, 13:15",
    },
    {
      id: "#003",
      customer: "Ana Oliveira",
      items: 5,
      amount: "R$ 328,50",
      status: "Concluída",
      paymentMethod: "Cartão de Débito",
      date: "Hoje, 11:42",
    },
    {
      id: "#004",
      customer: "Carlos Pereira",
      items: 2,
      amount: "R$ 97,80",
      status: "Concluída",
      paymentMethod: "PIX",
      date: "Hoje, 10:18",
    },
    {
      id: "#005",
      customer: "Laura Costa",
      items: 4,
      amount: "R$ 204,75",
      status: "Concluída",
      paymentMethod: "Cartão de Crédito",
      date: "Ontem, 17:53",
    },
  ];

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Vendas Recentes</CardTitle>
        <CardDescription>Últimas 5 vendas realizadas no sistema.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Código</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead className="hidden md:table-cell">Itens</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead className="hidden md:table-cell">Pagamento</TableHead>
                <TableHead className="hidden md:table-cell">Data/Hora</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell className="font-medium">{sale.id}</TableCell>
                  <TableCell>{sale.customer}</TableCell>
                  <TableCell className="hidden md:table-cell">{sale.items}</TableCell>
                  <TableCell>{sale.amount}</TableCell>
                  <TableCell className="hidden md:table-cell">{sale.paymentMethod}</TableCell>
                  <TableCell className="hidden md:table-cell">{sale.date}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                      {sale.status}
                    </Badge>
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
