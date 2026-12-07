import CompanyForm from "@/components/CompanyForm";

const FinalCTA = () => (
  <section id="contato" className="py-24 relative">
    <div className="absolute inset-0 bg-glow opacity-40" />
    <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
      <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
        Vamos conversar sobre o <span className="text-gradient-hero">seu negócio?</span>
      </h2>
      <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
        A primeira conversa é gratuita e sem compromisso. Você conta sua rotina, e a gente mostra o que
        a tecnologia pode fazer por você.
      </p>
      <CompanyForm />
    </div>
  </section>
);

export default FinalCTA;
