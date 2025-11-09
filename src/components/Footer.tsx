const Footer = () => {
  return (
    <footer className="bg-background py-8 px-4 border-t border-border">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground mb-2">
          Hood Fade — više od šišanja, to je stil života.
        </p>
        <p className="text-sm text-muted-foreground/70">
          © {new Date().getFullYear()} Hood Fade Barbershop. Sva prava zadržana.
        </p>
        <p className="text-xs text-muted-foreground/50 mt-4">
          By Meho Catic
        </p>
      </div>
    </footer>
  );
};

export default Footer;
