import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const Contact = () => {
  return (
    <section id="kontakt" className="py-20 px-4 bg-card">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-slide-up">
          <span className="text-gradient">Kontakt</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Lokacija</h3>
                <p className="text-muted-foreground">Sanski Most, Bosna i Hercegovina</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Telefon</h3>
                <a href="tel:+38766363481" className="text-muted-foreground hover:text-primary transition-colors">
                  +387 66 363 481
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Instagram className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Instagram</h3>
                <a
                  href="https://instagram.com/hood_fade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  @hood_fade
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Radno vrijeme</h3>
                <div className="text-muted-foreground space-y-1">
                  <p>Ponedjeljak - Petak: 09:00 - 20:00</p>
                  <p>Subota: 09:00 - 18:00</p>
                  <p>Nedjelja: Zatvoreno</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96 rounded-lg overflow-hidden animate-fade-in">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.5!2d16.655840115237996!3d44.76986694955505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDQ2JzExLjUiTiAxNsKwMzknMjEuMCJF!5e0!3m2!1sen!2sba!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hood Fade Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
