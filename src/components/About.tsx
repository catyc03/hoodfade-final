const About = () => {
  return (
    <section id="o-nama" className="py-20 px-4 bg-card">
      <div className="container mx-auto max-w-4xl">
        <div className="animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
            O <span className="text-gradient">nama</span>
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              Hood Fade nije samo frizerski salon – to je destinacija za sve muškarce koji žele 
              izgledati i osjećati se najbolje. Naš tim profesionalnih barbera donosi moderne 
              tehnike i klasične metode šišanja, kreirajući jedinstvene stilove za svakog klijenta.
            </p>
            <p>
              Od savršenog fade-a do preciznog uređivanja brade, u Hood Fade-u svaki detalj 
              ima značaj. Trudimo se da svaka posjeta bude više od običnog šišanja – to je 
              iskustvo koje ostavlja dojam.
            </p>
            <p className="text-primary font-semibold text-xl text-center pt-4">
              Tvoj stil, naša strast.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
