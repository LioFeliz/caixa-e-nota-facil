
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { 
  ArrowDown, 
  ArrowUp, 
  CreditCard, 
  DollarSign, 
  Package, 
  ShoppingCart 
} from "lucide-react";

export function DashboardCards() {
  const cards = [
    {
      title: "Vendas Hoje",
      value: "R$ 2.350,00",
      description: "+12% em relação a ontem",
      icon: ShoppingCart,
      trend: "up",
    },
    {
      title: "Produtos em Estoque",
      value: "458",
      description: "15 produtos com estoque baixo",
      icon: Package,
      trend: "down",
    },
    {
      title: "Notas Emitidas (Mês)",
      value: "124",
      description: "+8% em relação ao mês anterior",
      icon: FileText,
      trend: "up",
    },
    {
      title: "Ticket Médio",
      value: "R$ 120,50",
      description: "+5% em relação ao mês anterior",
      icon: CreditCard,
      trend: "up",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              {card.trend === "up" ? (
                <ArrowUp className="mr-1 h-4 w-4 text-success" />
              ) : (
                <ArrowDown className="mr-1 h-4 w-4 text-destructive" />
              )}
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  function FileText(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" x2="8" y1="13" y2="13" />
        <line x1="16" x2="8" y1="17" y2="17" />
        <line x1="10" x2="8" y1="9" y2="9" />
      </svg>
    );
  }
}
