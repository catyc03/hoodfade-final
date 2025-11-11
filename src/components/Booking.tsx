import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import blackTshirt from "@/assets/hoodfade-black-tshirt.png";
import whiteTshirt from "@/assets/hoodfade-white-tshirt.png";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    color: "",
    size: "",
    quantity: "1",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.color || !formData.size || !formData.quantity) {
      toast.error("Molimo popunite sva obavezna polja");
      return;
    }

    let message = `Nova narudžba Hood Fade majice 👕%0AIme i prezime: ${encodeURIComponent(
      formData.name
    )}%0ABoja: ${encodeURIComponent(formData.color)}%0Aveličina: ${encodeURIComponent(
      formData.size
    )}%0AKoličina: ${encodeURIComponent(formData.quantity)}`;

    // Only add note if user entered text
    if (formData.message.trim()) {
      message += `%0ANapomena: ${encodeURIComponent(formData.message)}`;
    }

    const whatsappUrl = `https://wa.me/38766363481?text=${message}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success("Preusmjeravamo vas na WhatsApp...");
    
    // Clear form
    setFormData({
      name: "",
      color: "",
      size: "",
      quantity: "1",
      message: "",
    });
  };

  return (
    <section id="rezervacija" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-slide-up">
          Poruči svoju <span className="text-gradient">Hood Fade majicu</span>
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-4 sm:p-8 rounded-lg animate-fade-in">
          <div className="space-y-2">
            <Label htmlFor="name">Ime i prezime *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Unesite ime i prezime"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-background border-border w-full"
            />
          </div>

          <div className="space-y-4">
            <Label>Boja majice *</Label>
            <RadioGroup
              value={formData.color}
              onValueChange={(value) => setFormData({ ...formData, color: value })}
              required
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="Bijela majica"
                  id="white"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="white"
                  className="flex flex-col items-center justify-center rounded-lg border-2 border-border bg-background p-4 hover:bg-muted cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:ring-2 peer-data-[state=checked]:ring-primary transition-all"
                >
                  <img
                    src={whiteTshirt}
                    alt="Bijela Hood Fade majica"
                    className="w-full max-w-[200px] h-auto mb-3 transition-all duration-300 [filter:drop-shadow(0_0_2px_#ff6600)_drop-shadow(0_0_8px_rgba(255,102,0,0.3))] peer-data-[state=checked]:[filter:drop-shadow(0_0_2px_#ffa64d)_drop-shadow(0_0_12px_rgba(255,166,77,0.5))]"
                  />
                  <span className="text-sm font-medium">Bijela majica</span>
                </Label>
              </div>

              <div>
                <RadioGroupItem
                  value="Crna majica"
                  id="black"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="black"
                  className="flex flex-col items-center justify-center rounded-lg border-2 border-border bg-background p-4 hover:bg-muted cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:ring-2 peer-data-[state=checked]:ring-primary transition-all"
                >
                  <img
                    src={blackTshirt}
                    alt="Crna Hood Fade majica"
                    className="w-full max-w-[200px] h-auto mb-3 transition-all duration-300 [filter:drop-shadow(0_0_2px_#ff6600)_drop-shadow(0_0_8px_rgba(255,102,0,0.3))] peer-data-[state=checked]:[filter:drop-shadow(0_0_2px_#ffa64d)_drop-shadow(0_0_12px_rgba(255,166,77,0.5))]"
                  />
                  <span className="text-sm font-medium">Crna majica</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="size">Veličina majice *</Label>
            <Select
              value={formData.size}
              onValueChange={(value) => setFormData({ ...formData, size: value })}
              required
            >
              <SelectTrigger className="bg-background border-border w-full">
                <SelectValue placeholder="Odaberite veličinu" />
              </SelectTrigger>
              <SelectContent>
                {sizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Količina *</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              placeholder="Unesite broj majica"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              required
              className="bg-background border-border w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Poruka / Dodatne napomene</Label>
            <Textarea
              id="message"
              placeholder="Unesite dodatne napomene (npr. posebne želje...)"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-background border-border min-h-24 w-full"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base sm:text-lg py-6 px-4"
          >
            <span className="break-words text-center">Pošalji narudžbu na WhatsApp</span>
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Booking;
