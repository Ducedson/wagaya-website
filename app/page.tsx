import {
  Globe,
  Mail,
  Server,
  Palette,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Websites Corporativos",
    description:
      "Websites modernos, rápidos e preparados para gerar resultados.",
    icon: Globe,
  },
  {
    title: "Emails Corporativos",
    description:
      "Comunicação profissional com o domínio da sua empresa.",
    icon: Mail,
  },
  {
    title: "Infraestrutura & Hospedagem",
    description:
      "Performance, estabilidade e segurança para o seu negócio.",
    icon: Server,
  },
  {
    title: "Rebranding",
    description:
      "Reposicionamento estratégico para marcas modernas e competitivas.",
    icon: Palette,
  },
];

export default function Home() {
  return (
    <main className="bg-[#050816] text-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#6d28d9,transparent_35%),radial-gradient(circle_at_bottom_left,#06b6d4,transparent_35%)] opacity-40" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-32">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
            Soluções Digitais para Empresas
          </span>

          <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight max-w-5xl">
            Transformamos negócios em
            <span className="block bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
              marcas digitais de alto impacto
            </span>
          </h1>

          <p className="mt-8 text-xl text-slate-400 max-w-3xl">
            Desenvolvemos websites corporativos, infraestrutura digital,
            emails empresariais, registo de domínios e estratégias de
            rebranding para empresas que querem crescer.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contacto"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-4 font-semibold transition hover:scale-105"
            >
              Solicitar Proposta
            </a>

            <a
              href="#servicos"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold backdrop-blur"
            >
              Conhecer Serviços
            </a>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <h3 className="text-4xl font-bold">100+</h3>
              <p className="text-slate-400">Projetos Entregues</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">99.9%</h3>
              <p className="text-slate-400">Disponibilidade</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">24/7</h3>
              <p className="text-slate-400">Suporte</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">+200</h3>
              <p className="text-slate-400">Contas Empresariais</p>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-cyan-400 font-semibold mb-4">
                QUEM SOMOS
              </p>

              <h2 className="text-4xl md:text-5xl font-bold">
                Construímos experiências digitais memoráveis
              </h2>
            </div>

            <div>
              <p className="text-slate-400 text-lg leading-8">
                A Wagaya é especializada em websites corporativos,
                domínios, emails profissionais, hospedagem e
                transformação digital. Ajudamos empresas a desenvolver
                uma presença online sólida, moderna e competitiva.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Design moderno e responsivo",
                  "Infraestrutura segura",
                  "Alta performance",
                  "Foco em resultados",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-cyan-400" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-cyan-400 font-semibold mb-4">
            NOSSOS SERVIÇOS
          </p>

          <h2 className="text-5xl font-bold mb-16">
            Soluções que impulsionam negócios
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8 transition-all duration-300 hover:border-cyan-400/40 hover:-translate-y-2"
                >
                  <Icon size={42} className="text-cyan-400 mb-6" />

                  <h3 className="text-2xl font-bold mb-4">
                    {service.title}
                  </h3>

                  <p className="text-slate-400">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contacto" className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-[40px] border border-white/10 bg-gradient-to-r from-violet-900/40 to-cyan-900/40 p-12 text-center backdrop-blur">
            <h2 className="text-4xl md:text-6xl font-bold">
              Vamos transformar o seu negócio?
            </h2>

            <p className="mt-6 text-slate-300 text-lg">
              Entre em contacto e descubra como podemos ajudar a sua
              empresa a crescer no ambiente digital.
            </p>

            <div className="mt-10 flex justify-center">
              <a
                href="https://wa.me/258845843683"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-black px-8 py-4 font-bold"
              >
                Falar no WhatsApp
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-8 text-slate-400">
              wagayaservicos@outlook.com
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <h3 className="font-bold text-xl">WAGAYA</h3>

          <p className="text-slate-500 text-sm">
            © 2026 Wagaya Serviços Digitais. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}