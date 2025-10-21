import { Phone, Mail, MapPin } from "lucide-react";
import logo from "../assets/oxtin-logo.png";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src={logo} alt="Oxtin Plagas" className="h-16 w-auto mb-4 brightness-0 invert" />
            <p className="text-sm opacity-80">
              Protección profesional contra plagas con más de 10 años de experiencia.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("guarantees")}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Garantías
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2 opacity-80">
                <Phone className="h-4 w-4" />
                <span>+57 311 7572104</span>
              </li>
              <li className="flex items-center space-x-2 opacity-80">
                <Mail className="h-4 w-4" />
                <span>extin.plagas.sas@gmail.com

</span>
              </li>
              <li className="flex items-center space-x-2 opacity-80">
                <MapPin className="h-4 w-4" />
                <span>Cali, Valle del Cauca, Colombia</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Horarios</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Lunes - Viernes: 7AM - 7PM</li>
              <li>Sábados: 8AM - 5PM</li>
              <li>Domingos: Solo emergencias</li>
              <li className="text-primary font-semibold pt-2">Emergencias 24/7</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Oxtin Plagas SAS. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
