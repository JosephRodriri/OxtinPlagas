import { Button } from "../components/ui/button";
import { Shield, CheckCircle2, Phone } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-secondary pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-8">
            <Shield className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary">
              100% de efectividad garantizada
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            Protección Profesional
            <span className="text-primary block mt-2">Contra Plagas</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Soluciones integrales de control de plagas y fumigación para tu hogar o negocio. 
            Resultados garantizados con tecnología de última generación.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" onClick={scrollToContact} className="text-lg font-semibold px-8">
              <Phone className="mr-2 h-5 w-5" />
              Solicitar Cotización
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const element = document.getElementById("services");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="text-lg font-semibold px-8"
            >
              Ver Servicios
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center p-6 bg-card rounded-xl border border-border">
              <CheckCircle2 className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">100% Seguro</h3>
              <p className="text-sm text-muted-foreground">Productos certificados y eco-amigables</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-card rounded-xl border border-border">
              <CheckCircle2 className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">Garantía Total</h3>
              <p className="text-sm text-muted-foreground">Cobertura completa de nuestros servicios</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-card rounded-xl border border-border">
              <CheckCircle2 className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">Atención 24/7</h3>
              <p className="text-sm text-muted-foreground">Siempre disponibles para emergencias</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
