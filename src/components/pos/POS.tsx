
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CreditCard,
  Minus,
  Plus,
  Search,
  Trash2,
  Banknote,
  QrCode,
  RefreshCw
} from "lucide-react";

export function POS() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Notebook Dell Inspiron",
      price: 3599.9,
      quantity: 1,
    },
    {
      id: 2,
      name: "Mouse sem fio Logitech",
      price: 129.9,
      quantity: 1,
    },
  ]);

  const [paymentMethod, setPaymentMethod] = useState("credit");
  
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.12; // 12% tax
  const total = subtotal + tax;
  
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Product Search and Grid */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Caixa</CardTitle>
          <CardDescription>Registre vendas e emita comprovantes</CardDescription>
          <div className="relative mt-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar produtos por nome ou código de barras..."
              className="pl-8"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
            {[
              { id: "p1", name: "Notebook Dell", price: 3599.9, image: "💻" },
              { id: "p2", name: "Monitor LG", price: 899.9, image: "🖥️" },
              { id: "p3", name: "Teclado", price: 259.9, image: "⌨️" },
              { id: "p4", name: "Mouse Logitech", price: 129.9, image: "🖱️" },
              { id: "p5", name: "Headset", price: 399.9, image: "🎧" },
              { id: "p6", name: "SSD 500GB", price: 349.9, image: "💾" },
            ].map((product) => (
              <button
                key={product.id}
                className="rounded-lg border border-border p-4 h-28 flex flex-col items-center justify-center hover:bg-secondary/50 transition-colors"
              >
                <span className="text-2xl mb-1">{product.image}</span>
                <span className="text-sm font-medium line-clamp-1">{product.name}</span>
                <span className="text-xs text-muted-foreground">
                  {formatCurrency(product.price)}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cart and Checkout */}
      <Card>
        <CardHeader>
          <CardTitle>Carrinho</CardTitle>
          <CardDescription>{totalItems} itens no carrinho</CardDescription>
        </CardHeader>
        <CardContent className="px-3 py-0">
          <div className="max-h-[280px] overflow-auto scrollbar-hide">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-full">Produto</TableHead>
                  <TableHead className="text-right">Subtotal</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cartItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium line-clamp-1">{item.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatCurrency(item.price)} x {item.quantity}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.price * item.quantity)}
                    </TableCell>
                    <TableCell className="flex items-center space-x-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-4 text-center">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <div className="border-t border-border mt-4 pt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Subtotal:</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Impostos (12%):</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-sm font-medium mb-2">Método de Pagamento</p>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={paymentMethod === "credit" ? "default" : "outline"}
                className="flex flex-col h-16 gap-1 items-center justify-center"
                onClick={() => setPaymentMethod("credit")}
              >
                <CreditCard size={16} />
                <span className="text-xs">Cartão</span>
              </Button>
              <Button
                variant={paymentMethod === "cash" ? "default" : "outline"}
                className="flex flex-col h-16 gap-1 items-center justify-center"
                onClick={() => setPaymentMethod("cash")}
              >
                <Banknote size={16} />
                <span className="text-xs">Dinheiro</span>
              </Button>
              <Button
                variant={paymentMethod === "pix" ? "default" : "outline"}
                className="flex flex-col h-16 gap-1 items-center justify-center"
                onClick={() => setPaymentMethod("pix")}
              >
                <QrCode size={16} />
                <span className="text-xs">PIX</span>
              </Button>
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <Button className="w-full">Finalizar Venda</Button>
            <Button variant="outline" className="w-full flex items-center justify-center gap-2">
              <RefreshCw size={16} />
              <span>Limpar Carrinho</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
