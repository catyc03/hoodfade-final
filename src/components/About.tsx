const About = () => {
  return <section id="o-nama" className="py-20 px-4 bg-card">
      <div className="container mx-auto max-w-4xl">
        <div className="animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
            O <span className="text-gradient">nama</span>
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>Novootvoreni smo frizerski salon u Sanskom Mostu, ali već stvaramo svoj prepoznatljiv stil.
U Hood Fade-u vjerujemo da pravi izgled dolazi iz kombinacije stručnosti, dobre energije i povjerenja.
          </p>
            <p>Naši klijenti nisu samo mušterije – oni su dio Hood Fade priče koja tek počinje.
Dođi, opusti se i izađi sa frizurom koja priča za tebe.</p>
            <p className="text-primary font-semibold text-xl text-center pt-4">
              Tvoj stil, naša strast.
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default About;