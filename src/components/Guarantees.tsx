import { Shield, Award, Clock, ThumbsUp, BadgeCheck, Users } from "lucide-react";

const Guarantees = () => {
  const guarantees = [
    {
      icon: Shield,
      title: "Garantía de Satisfacción",
      description: "Si no estás satisfecho con nuestro servicio, volvemos sin costo adicional hasta resolver el problema completamente.",
    },
    {
      icon: Award,
      title: "Personal Certificado",
      description: "Todo nuestro equipo está capacitado y certificado en el manejo seguro de productos de control de plagas.",
    },
    {
      icon: Clock,
      title: "Atención Inmediata",
      description: "Respondemos emergencias 24/7. Disponibles los 365 días del año para atender tus necesidades urgentes.",
    },
    {
      icon: ThumbsUp,
      title: "Productos Aprobados",
      description: "Utilizamos únicamente productos certificados por las autoridades sanitarias, seguros para tu familia y mascotas.",
    },
    {
      icon: BadgeCheck,
      title: "Cobertura Extendida",
      description: "Todos nuestros servicios incluyen garantía extendida y seguimiento para asegurar resultados duraderos.",
    },
    {
      icon: Users,
      title: "Asesoría Continua",
      description: "Soporte técnico permanente y recomendaciones personalizadas para mantener tu espacio libre de plagas.",
    },
  ];

  return (
    <section id="guarantees" className="py-24 bg-gradient-to-br from-secondary to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Nuestra experiencia y compromiso nos convierten en tu mejor aliado contra las plagas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            return (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg"
              >
                <div className="h-16 w-16 bg-primary rounded-xl flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {guarantee.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {guarantee.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-card p-8 md:p-12 rounded-2xl border-2 border-primary/20">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Garantía de Resultados
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Estamos tan seguros de la efectividad de nuestros servicios que ofrecemos una garantía total. 
              Si las plagas regresan dentro del período de garantía, regresamos de forma gratuita tantas veces 
              como sea necesario hasta solucionar el problema definitivamente.
            </p>
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-6 py-3 rounded-full">
              <BadgeCheck className="h-6 w-6 text-primary" />
              <span className="font-semibold text-primary">
                Respaldados por más de 10 clientes satisfechos
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantees;
