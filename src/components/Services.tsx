import { Scissors } from "lucide-react";
import TrimmerIcon from "./icons/TrimmerIcon";
import RazorIcon from "./icons/RazorIcon";
import CombIcon from "./icons/CombIcon";

const services = [
  {
    icon: Scissors,
    title: "Šišanje i fade",
    description: "Moderne frizure, clean fade od skin do mid fade, tapered cuts",
  },
  {
    icon: TrimmerIcon,
    title: "Uređivanje brade",
    description: "Precizno oblikovanje, trimovanje i njega brade",
  },
  {
    icon: RazorIcon,
    title: "Klasično brijanje",
    description: "Tradicionalno brijanje sa toplim ručnikom i straight razor",
  },
  {
    icon: CombIcon,
    title: "Styling",
    description: "Profesionalni styling sa premium proizvodima",
  },
];

const Services = () => {
  return (
    <section id="usluge" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-slide-up">
          Naše <span className="text-gradient">usluge</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg hover:bg-card/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <service.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
