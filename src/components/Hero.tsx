import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.querySelector("#rezervacija");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 text-center px-4 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-foreground">Fresh Cuts.</span>
          <br />
          <span className="text-foreground">Clean Fades.</span>
          <br />
          <span className="text-gradient">Real Style.</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Dobrodošli u Hood Fade – tvoj prostor za profesionalno šišanje, fade i styling
        </p>
        <Button
          onClick={scrollToBooking}
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6"
        >
          Rezerviši termin
        </Button>
      </div>
    </section>
  );
};

export default Hero;
