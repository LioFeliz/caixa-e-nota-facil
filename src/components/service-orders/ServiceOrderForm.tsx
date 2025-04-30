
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
  FileText,
  Plus,
  Printer,
  Search,
  Send,
  Trash2,
  ClipboardCheck,
  Clock,
  User
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export function ServiceOrderForm() {
  const [activeTab, setActiveTab] = useState("new");
  
  return (
    <Tabs defaultValue="new" className="space-y-4" onValueChange={setActiveTab}>
      <TabsList>
        <TabsTrigger value="new">Nova Ordem de Serviço</TabsTrigger>
        <TabsTrigger value="history">Histórico de Ordens</TabsTrigger>
      </TabsList>
      
      <TabsContent value="new" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Registro de Ordem de Serviço</CardTitle>
            <CardDescription>
              Preencha os dados para criar uma nova ordem de serviço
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
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" placeholder="(00) 00000-0000" />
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
                    <Label htmlFor="priority">Prioridade</Label>
                    <Select defaultValue="normal">
                      <SelectTrigger id="priority">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Baixa</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="high">Alta</SelectItem>
                        <SelectItem value="urgent">Urgente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select defaultValue="open">
                      <SelectTrigger id="status">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">Aberta</SelectItem>
                        <SelectItem value="in_progress">Em Andamento</SelectItem>
                        <SelectItem value="waiting_parts">Aguardando Peças</SelectItem>
                        <SelectItem value="completed">Concluída</SelectItem>
                        <SelectItem value="cancelled">Cancelada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="technician">Técnico Responsável</Label>
                  <Select>
                    <SelectTrigger id="technician">
                      <SelectValue placeholder="Selecione um técnico" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech1">Carlos Silva</SelectItem>
                      <SelectItem value="tech2">Ana Oliveira</SelectItem>
                      <SelectItem value="tech3">Roberto Santos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="scheduledDate">Data Agendada</Label>
                  <Input id="scheduledDate" type="date" />
                </div>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <Label htmlFor="description">Descrição do Problema</Label>
                <Textarea 
                  id="description" 
                  placeholder="Descreva detalhadamente o problema relatado pelo cliente" 
                  className="min-h-24"
                />
              </div>
              
              <div>
                <Label htmlFor="equipment">Equipamento</Label>
                <Input id="equipment" placeholder="Modelo, marca e número de série" />
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">Peças e Serviços</h3>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Adicionar Item
                </Button>
              </div>
              
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40%]">Descrição</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Qtd</TableHead>
                      <TableHead>Valor Unit.</TableHead>
                      <TableHead>Subtotal</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Mão de obra - Manutenção</TableCell>
                      <TableCell>Serviço</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>R$ 150,00</TableCell>
                      <TableCell>R$ 150,00</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Placa de circuito principal</TableCell>
                      <TableCell>Peça</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>R$ 320,00</TableCell>
                      <TableCell>R$ 320,00</TableCell>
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
                    <span>R$ 470,00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Desconto:</span>
                    <span>R$ 0,00</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Total:</span>
                    <span>R$ 470,00</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline">Cancelar</Button>
                <Button>Salvar Ordem</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="history">
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Ordens de Serviço</CardTitle>
            <CardDescription>
              Consulte e gerencie ordens de serviço
            </CardDescription>
            <div className="flex flex-col md:flex-row gap-4 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por número, cliente ou equipamento..."
                  className="pl-8"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="open">Aberta</SelectItem>
                  <SelectItem value="in_progress">Em Andamento</SelectItem>
                  <SelectItem value="waiting_parts">Aguardando Peças</SelectItem>
                  <SelectItem value="completed">Concluída</SelectItem>
                  <SelectItem value="cancelled">Cancelada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead className="hidden md:table-cell">Data</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      number: "OS-00001",
                      customer: "Maria Silva",
                      equipmentType: "Notebook Dell",
                      date: "12/04/2025",
                      status: "Concluída",
                      value: "R$ 470,00"
                    },
                    {
                      number: "OS-00002",
                      customer: "João Santos",
                      equipmentType: "Impressora HP",
                      date: "11/04/2025",
                      status: "Em Andamento",
                      value: "R$ 320,00"
                    },
                    {
                      number: "OS-00003",
                      customer: "Ana Oliveira",
                      equipmentType: "Smartphone Samsung",
                      date: "10/04/2025",
                      status: "Aguardando Peças",
                      value: "R$ 290,00"
                    },
                    {
                      number: "OS-00004",
                      customer: "Carlos Pereira",
                      equipmentType: "Monitor LG",
                      date: "09/04/2025",
                      status: "Aberta",
                      value: "R$ 150,00"
                    },
                    {
                      number: "OS-00005",
                      customer: "Laura Costa",
                      equipmentType: "Desktop Lenovo",
                      date: "08/04/2025",
                      status: "Cancelada",
                      value: "R$ 0,00"
                    }
                  ].map((order, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {order.number}
                        <div className="text-xs text-muted-foreground">{order.equipmentType}</div>
                      </TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell className="hidden md:table-cell">{order.date}</TableCell>
                      <TableCell>
                        <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                          ${
                            order.status === "Concluída" 
                              ? "bg-success/10 text-success" 
                              : order.status === "Em Andamento"
                              ? "bg-info/10 text-info"
                              : order.status === "Aberta"
                              ? "bg-primary/10 text-primary"
                              : order.status === "Aguardando Peças"
                              ? "bg-warning/10 text-warning"
                              : "bg-muted/50 text-muted-foreground"
                          }
                        `}>
                          {order.status}
                        </div>
                      </TableCell>
                      <TableCell>{order.value}</TableCell>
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
