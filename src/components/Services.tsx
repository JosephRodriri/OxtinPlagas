import { Bug, Home, Building2, Leaf, Shield, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Bug,
      title: "Control de Plagas Residencial",
      description: "Protección completa para tu hogar contra hormigas, cucarachas, termitas y más. Tratamientos personalizados y seguros para tu familia.",
    },
    {
      icon: Building2,
      title: "Fumigación Comercial",
      description: "Soluciones integrales para empresas, restaurantes, hoteles e industrias. Cumplimiento de normativas sanitarias garantizado.",
    },
    {
      icon: Home,
      title: "Desinfección de Espacios",
      description: "Servicios profesionales de sanitización y desinfección de ambientes. Eliminación de bacterias, virus y microorganismos.",
    },
    {
      icon: Leaf,
      title: "Control de Roedores",
      description: "Programas efectivos para el control y eliminación de ratas y ratones. Prevención y erradicación garantizada.",
    },
    {
      icon: Shield,
      title: "Fumigación Preventiva",
      description: "Planes de mantenimiento preventivo con visitas programadas. Evita infestaciones antes de que ocurran.",
    },
    {
      icon: Sparkles,
      title: "Tratamiento de Termitas",
      description: "Soluciones especializadas contra termitas y comejenes. Protege la estructura de tu propiedad.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos soluciones completas y personalizadas para cada tipo de plaga y necesidad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2"
              >
                <CardHeader>
                  <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
