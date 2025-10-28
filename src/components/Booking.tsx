import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const services = [
  "Šišanje i fade",
  "Uređivanje brade",
  "Klasično brijanje",
  "Styling",
  "Komplet (Šišanje + brada)",
];

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    datetime: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.service || !formData.datetime) {
      toast.error("Molimo popunite sva obavezna polja");
      return;
    }

    // Format date and time for Bosnian locale (dd.MM.yyyy HH:mm)
    const dateObj = new Date(formData.datetime);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    const formattedDateTime = `${day}.${month}.${year} u ${hours}:${minutes}h`;

    const message = `Zdravo! Želio bih rezervisati termin u Hood Fade salonu.%0AIme: ${encodeURIComponent(
      formData.name
    )}%0AUsluga: ${encodeURIComponent(formData.service)}%0ADatum i vrijeme: ${encodeURIComponent(
      formattedDateTime
    )}%0APoruka: ${encodeURIComponent(formData.message || "Nema dodatne poruke")}`;

    const whatsappUrl = `https://wa.me/38766363481?text=${message}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success("Preusmjeravamo vas na WhatsApp...");
  };

  return (
    <section id="rezervacija" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-slide-up">
          Rezerviši <span className="text-gradient">termin</span>
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-lg animate-fade-in">
          <div className="space-y-2">
            <Label htmlFor="name">Ime i prezime *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Unesite ime i prezime"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-background border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="service">Usluga *</Label>
            <Select
              value={formData.service}
              onValueChange={(value) => setFormData({ ...formData, service: value })}
              required
            >
              <SelectTrigger className="bg-background border-border">
                <SelectValue placeholder="Odaberite uslugu" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="datetime">Datum i vrijeme *</Label>
            <Input
              id="datetime"
              type="datetime-local"
              value={formData.datetime}
              onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
              required
              className="bg-background border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Poruka</Label>
            <Textarea
              id="message"
              placeholder="Dodatne napomene..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-background border-border min-h-24"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6"
          >
            Rezerviši termin
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Booking;
