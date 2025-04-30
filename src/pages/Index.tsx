
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3,
  Package,
  ShoppingCart,
  FileText
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  
  const features = [
    {
      title: "Dashboard",
      description: "Visualize métricas e indicadores do seu negócio em tempo real",
      icon: BarChart3,
      path: "/dashboard"
    },
    {
      title: "Controle de Estoque",
      description: "Gerencie seu inventário, produtos e categorias",
      icon: Package,
      path: "/estoque"
    },
    {
      title: "Frente de Caixa",
      description: "Sistema de PDV completo para registrar vendas",
      icon: ShoppingCart,
      path: "/caixa"
    },
    {
      title: "Notas Fiscais Eletrônicas",
      description: "Emita e gerencie notas fiscais eletrônicas de forma simples",
      icon: FileText,
      path: "/notas-fiscais"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center">
            <h1 className="text-xl font-bold">CaixaFácil</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Funcionalidades
            </a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre
            </a>
            <Button variant="outline" onClick={() => navigate("/dashboard")}>
              Acessar Sistema
            </Button>
          </nav>
          <div className="md:hidden">
            <Button variant="outline" onClick={() => navigate("/dashboard")}>
              Acessar
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4 py-12 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                Sistema de gerenciamento comercial completo
              </h1>
              <p className="text-xl text-muted-foreground">
                Controle de estoque, frente de caixa e declaração de notas fiscais eletrônicas em uma única plataforma.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" onClick={() => navigate("/dashboard")}>
                  Começar agora
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/dashboard")}>
                  Conheça mais
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="border border-border rounded-md shadow-lg p-4 bg-card">
                <div className="aspect-video w-full rounded-md bg-muted flex items-center justify-center text-center">
                  <div className="p-6">
                    <h3 className="text-xl font-medium mb-2">CaixaFácil</h3>
                    <p className="text-muted-foreground text-sm">
                      Sistema de gerenciamento para seu negócio
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-background py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Principais Funcionalidades</h2>
            <p className="text-muted-foreground mt-2">
              Tudo o que você precisa para gerenciar seu negócio
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-sm transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-primary" 
                  onClick={() => navigate(feature.path)}
                >
                  Acessar
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-muted py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Sobre o CaixaFácil</h2>
            <p className="text-muted-foreground mb-8">
              O CaixaFácil é um sistema completo para gerenciamento comercial, 
              desenvolvido para simplificar o dia a dia do seu negócio com ferramentas
              modernas e fáceis de usar.
            </p>
            <Button onClick={() => navigate("/dashboard")}>Acessar o Sistema</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              &copy; 2025 CaixaFácil. Todos os direitos reservados.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Termos de Uso
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Privacidade
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Contato
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
