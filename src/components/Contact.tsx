import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./../components/ui/card";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "El nombre es requerido").max(100, "Máximo 100 caracteres"),
  email: z.string().trim().email("Email inválido").max(255, "Máximo 255 caracteres"),
  phone: z.string().trim().min(1, "El teléfono es requerido").max(20, "Máximo 20 caracteres"),
  message: z.string().trim().min(1, "El mensaje es requerido").max(1000, "Máximo 1000 caracteres"),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const buildWhatsAppUrl = (phone: string, text: string) => {
  // phone = "573212735206"
  const base = `https://wa.me/${phone}`;
  return `${base}?text=${encodeURIComponent(text)}`;
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validated = contactSchema.parse(formData);
      
     // Construir el texto para WhatsApp
      const text = `Hola, mi nombre es ${validated.name}. Estoy interesado en sus servicios. Mi correo es ${validated.email} y mi teléfono es ${validated.phone}. Mensaje: ${validated.message}`;

      const waUrl = buildWhatsAppUrl("573156605053", text);

      await new Promise(resolve => setTimeout(resolve, 1000));

      window.open(waUrl, "_blank", "noopener,noreferrer");

      
      toast({
      title: "¡Mensaje enviado!",
      description: "Se abrió WhatsApp con tu mensaje. Nos pondremos en contacto.",
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      toast({
        title: "Error en el formulario",
        description: error.errors[0].message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Error",
        description: "Ocurrió un error inesperado.",
        variant: "destructive",
      });
    }
  } finally {
    setIsSubmitting(false);
  }
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contáctanos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            ¿Listo para proteger tu espacio? Solicita una cotización gratuita sin compromiso
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <Card className="border-2 h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Solicita tu Cotización</CardTitle>
                <CardDescription>
                  Completa el formulario y te responderemos a la brevedad
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      name="name"
                      placeholder="Nombre completo"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      maxLength={255}
                    />
                  </div>
                  <div>
                    <Input
                      name="phone"
                      type="tel"
                      placeholder="Teléfono"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      maxLength={20}
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Cuéntanos sobre tu problema con plagas..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      maxLength={1000}
                      rows={5}
                    />
                  </div>
                   <a href="https://wa.me/573212735206?text=Hola,%20mi%20nombre%20es%20${encodeURIComponent(validated.name)}.%20Estoy%20interesado%20en%20sus%20servicios.%20Mi%20correo%20es%20${encodeURIComponent(validated.email)}%20y%20mi%20teléfono%20es%20${encodeURIComponent(validated.phone)}.%20Mensaje:%20${encodeURIComponent(validated.message)}" target="_blank" rel="noopener noreferrer">
                  <Button type="submit" className="w-full text-lg font-semibold" disabled={isSubmitting}>
                    <Send className="mr-2 h-5 w-5" />
                    {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                  </Button>
                  </a>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Teléfono</h3>
                    <p className="text-muted-foreground">+57 324 5692506</p>
                    <p className="text-muted-foreground">+57 311 7572104</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Email</h3>
                    <p className="text-muted-foreground">info@oxtinplagas.com</p>
                    <p className="text-muted-foreground">extin.plagas.sas@gmail.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Ubicación</h3>
                    <p className="text-muted-foreground">
                      Cali, Valle del Cauca, Colombia<br />
                      Cobertura en toda la ciudad
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 bg-primary/5">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Horario de Atención</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Lunes - Viernes:</strong> 7:00 AM - 7:00 PM</p>
                  <p><strong>Sábados:</strong> 8:00 AM - 5:00 PM</p>
                  <p><strong>Domingos:</strong> Emergencias</p>
                  <p className="text-primary font-semibold mt-4">✓ Atención de emergencias 24/7</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
