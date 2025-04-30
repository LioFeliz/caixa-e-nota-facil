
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
import { Label } from "@/components/ui/label";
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
  ChevronDown,
  FileText,
  Plus,
  Printer,
  Search,
  Send,
  Trash2
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function InvoiceForm() {
  const [activeTab, setActiveTab] = useState("new");
  
  return (
    <Tabs defaultValue="new" className="space-y-4" onValueChange={setActiveTab}>
      <TabsList>
        <TabsTrigger value="new">Nova Nota Fiscal</TabsTrigger>
        <TabsTrigger value="history">Histórico de Notas</TabsTrigger>
      </TabsList>
      
      <TabsContent value="new" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Emissão de Nota Fiscal Eletrônica</CardTitle>
            <CardDescription>
              Preencha os dados para emitir uma nova NF-e
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="customer">Cliente</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="customer"
                      placeholder="Buscar cliente por nome ou CNPJ/CPF"
                      className="pl-8"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="document">CNPJ/CPF</Label>
                    <Input id="document" placeholder="00.000.000/0000-00" disabled />
                  </div>
                  <div>
                    <Label htmlFor="ie">Inscrição Estadual</Label>
                    <Input id="ie" placeholder="Inscrição Estadual" disabled />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="address">Endereço</Label>
                  <Input id="address" placeholder="Endereço completo" disabled />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="invoiceType">Tipo de Nota</Label>
                    <Select defaultValue="sale">
                      <SelectTrigger id="invoiceType">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sale">Venda</SelectItem>
                        <SelectItem value="return">Devolução</SelectItem>
                        <SelectItem value="complimentary">Bonificação</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="paymentMethod">Forma de Pagamento</Label>
                    <Select defaultValue="creditCard">
                      <SelectTrigger id="paymentMethod">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="creditCard">Cartão de Crédito</SelectItem>
                        <SelectItem value="debitCard">Cartão de Débito</SelectItem>
                        <SelectItem value="cash">Dinheiro</SelectItem>
                        <SelectItem value="pix">PIX</SelectItem>
                        <SelectItem value="bankSlip">Boleto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="natureOperation">Natureza da Operação</Label>
                    <Select defaultValue="sale">
                      <SelectTrigger id="natureOperation">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sale">Venda de Mercadorias</SelectItem>
                        <SelectItem value="service">Prestação de Serviços</SelectItem>
                        <SelectItem value="return">Devolução de Mercadorias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="invoiceSeries">Série</Label>
                    <Input id="invoiceSeries" defaultValue="1" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="notes">Informações Adicionais</Label>
                  <Input id="notes" placeholder="Observações" />
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">Produtos</h3>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Adicionar Produto
                </Button>
              </div>
              
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40%]">Produto</TableHead>
                      <TableHead>Qtd</TableHead>
                      <TableHead>Valor Unit.</TableHead>
                      <TableHead>Subtotal</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Notebook Dell Inspiron</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>R$ 3.599,90</TableCell>
                      <TableCell>R$ 3.599,90</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Mouse sem fio Logitech</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>R$ 129,90</TableCell>
                      <TableCell>R$ 129,90</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              
              <div className="flex justify-end mt-6">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Subtotal:</span>
                    <span>R$ 3.729,80</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Impostos:</span>
                    <span>R$ 447,58</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Total:</span>
                    <span>R$ 4.177,38</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline">Cancelar</Button>
                <Button>Emitir Nota Fiscal</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="history">
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Notas Fiscais</CardTitle>
            <CardDescription>
              Consulte e gerencie notas fiscais emitidas
            </CardDescription>
            <div className="flex flex-col md:flex-row gap-4 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por número, cliente ou CNPJ/CPF..."
                  className="pl-8"
                />
              </div>
              <select className="h-10 rounded-md border border-input bg-background px-3 py-2">
                <option value="all">Todos os status</option>
                <option value="approved">Aprovada</option>
                <option value="processing">Processando</option>
                <option value="rejected">Rejeitada</option>
                <option value="cancelled">Cancelada</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead className="hidden md:table-cell">Emissão</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      number: "000000001",
                      series: "1",
                      customer: "Maria Silva",
                      document: "123.456.789-00",
                      date: "12/04/2025",
                      value: "R$ 4.177,38",
                      status: "Aprovada"
                    },
                    {
                      number: "000000002",
                      series: "1",
                      customer: "João Santos",
                      document: "234.567.890-00",
                      date: "11/04/2025",
                      value: "R$ 1.259,90",
                      status: "Aprovada"
                    },
                    {
                      number: "000000003",
                      series: "1",
                      customer: "Ana Oliveira",
                      document: "345.678.901-00",
                      date: "10/04/2025",
                      value: "R$ 3.850,00",
                      status: "Processando"
                    },
                    {
                      number: "000000004",
                      series: "1",
                      customer: "Carlos Pereira",
                      document: "456.789.012-00",
                      date: "09/04/2025",
                      value: "R$ 780,50",
                      status: "Rejeitada"
                    },
                    {
                      number: "000000005",
                      series: "1",
                      customer: "Laura Costa",
                      document: "567.890.123-00",
                      date: "08/04/2025",
                      value: "R$ 2.345,75",
                      status: "Cancelada"
                    }
                  ].map((invoice, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {invoice.number}
                        <div className="text-xs text-muted-foreground">Série: {invoice.series}</div>
                      </TableCell>
                      <TableCell>
                        {invoice.customer}
                        <div className="text-xs text-muted-foreground">{invoice.document}</div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{invoice.date}</TableCell>
                      <TableCell>{invoice.value}</TableCell>
                      <TableCell>
                        <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                          ${
                            invoice.status === "Aprovada" 
                              ? "bg-success/10 text-success" 
                              : invoice.status === "Processando"
                              ? "bg-info/10 text-info"
                              : invoice.status === "Rejeitada"
                              ? "bg-destructive/10 text-destructive"
                              : "bg-muted/50 text-muted-foreground"
                          }
                        `}>
                          {invoice.status}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" title="Visualizar">
                          <FileText className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Imprimir">
                          <Printer className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Enviar por email">
                          <Send className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
