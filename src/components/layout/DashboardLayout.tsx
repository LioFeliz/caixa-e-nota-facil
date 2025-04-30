
import { ReactNode, useState } from "react";
import { Navbar } from "./Navbar";
import { 
  Sidebar,
  SidebarContent, 
  SidebarFooter,
  SidebarGroup, 
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  BarChart3, 
  Package, 
  ShoppingCart, 
  ClipboardCheck, 
  Settings,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: BarChart3,
    },
    {
      title: "Estoque",
      path: "/estoque",
      icon: Package,
    },
    {
      title: "Caixa",
      path: "/caixa",
      icon: ShoppingCart,
    },
    {
      title: "Ordens de Serviço",
      path: "/ordens-servico",
      icon: ClipboardCheck,
    },
  ];
  
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <Sidebar className="border-r border-border">
          <div className="p-3">
            <h1 className="text-xl font-bold px-3 py-4 text-sidebar-foreground">
              {collapsed ? "CF" : "CaixaFácil"}
            </h1>
          </div>
          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.path}>
                      <SidebarMenuButton
                        className={cn(
                          "p-4",
                          location.pathname === item.path && "bg-sidebar-accent text-primary"
                        )}
                        onClick={() => navigate(item.path)}
                      >
                        <item.icon size={22} />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            
            <div className="mt-auto">
              <SidebarGroup className="mt-8">
                <SidebarGroupLabel>Configurações</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Settings size={22} />
                        <span>Configurações</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </div>
          </SidebarContent>
          <SidebarFooter className="p-5">
            <Button variant="outline" className="w-full flex items-center justify-center gap-2">
              <LogOut size={18} />
              <span>Sair</span>
            </Button>
          </SidebarFooter>
        </Sidebar>
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
