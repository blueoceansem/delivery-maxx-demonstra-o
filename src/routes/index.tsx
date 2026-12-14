import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Bike,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  LayoutList,
  MapPin,
  MessageCircle,
  Package,
  Repeat,
  Plug,
  Bot,
  BadgeCheck,
  Store,
  Clock,
} from "lucide-react";
import logo from "../assets/logo-dm-nova.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Delivery Maxx — Gestão de delivery para restaurantes" },
      {
        name: "description",
        content:
          "Leve os pedidos do seu delivery para uma única fila. O Léo recebe pedidos pelo WhatsApp e os registra no Delivery Maxx.",
      },
      { property: "og:title", content: "Delivery Maxx — Gestão de delivery para restaurantes" },
      { property: "og:description", content: "Leve os pedidos do seu delivery para uma única fila." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#demonstracao"
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5 ${className}`}
    >
      Solicitar demonstração
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${
        dark ? "border-brand/40 bg-primary-foreground/5 text-brand-soft" : "border-brand/30 bg-brand-soft text-brand-dark"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand anim-pulse" />
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-navy-3/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3">
        <a href="#topo" aria-label="Delivery Maxx">
          <img src={logo.url} alt="Delivery Maxx" className="h-10 w-auto" width={112} height={40} />
        </a>
        <a
          href="#demonstracao"
          className="rounded-full bg-brand-gradient px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5 sm:text-sm"
        >
          Solicitar demonstração
        </a>
      </div>
    </header>
  );
}

const channels = [
  { label: "WhatsApp · Léo", icon: MessageCircle, item: "Hambúrguer", note: "sem cebola", tone: "bg-success" },
  { label: "iFood", icon: Store, item: "Combo família", note: "", tone: "bg-destructive" },
  { label: "Cardápio próprio", icon: LayoutList, item: "Pizza grande", note: "", tone: "bg-brand" },
  { label: "99Food", icon: Bike, item: "Açaí 500ml", note: "", tone: "bg-chart-4" },
];

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-hero text-primary-foreground">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="anim-blob absolute -right-40 -top-40 h-[520px] w-[520px] bg-brand/25 blur-3xl" />
      <div className="anim-blob absolute -bottom-52 -left-40 h-[460px] w-[460px] bg-navy-2/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-5 pb-28 pt-16 lg:grid-cols-[1fr_1.02fr] lg:pt-24">
        <div>
          <Reveal>
            <Tag dark>Gestão de delivery para restaurantes</Tag>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              Leve os pedidos do seu delivery para uma <span className="text-brand">única fila</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              O Léo recebe pedidos pelo WhatsApp e os registra no Delivery Maxx depois da confirmação do cliente. Sua
              equipe acompanha esses pedidos junto com os do cardápio próprio e dos marketplaces integrados.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <CtaButton />
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-primary-foreground/60">
              <BadgeCheck className="h-4 w-4 text-brand" />
              Veja como o Delivery Maxx pode funcionar com os canais que seu restaurante já usa.
            </p>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="relative">
            <div className="rounded-[28px] border border-primary-foreground/15 bg-primary-foreground/[0.06] p-3 shadow-2xl backdrop-blur">
              <div className="rounded-[20px] bg-background p-5 text-foreground">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-navy">
                    <LayoutList className="h-4 w-4 text-brand" /> Fila única
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-[11px] font-semibold text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success anim-pulse" /> ao vivo
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {channels.map((c, i) => (
                    <li
                      key={c.label}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3"
                      style={{ animation: `slide-in .6s ${0.5 + i * 0.15}s both` }}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${c.tone} text-primary-foreground`}>
                        <c.icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-navy">{c.item}</p>
                        <p className="truncate text-xs text-muted-foreground">{c.label}</p>
                      </div>
                      {c.note && (
                        <span className="shrink-0 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-bold text-brand-dark">
                          {c.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="anim-float absolute -left-6 -top-6 hidden items-center gap-2 rounded-2xl bg-background px-4 py-3 text-sm font-semibold text-navy shadow-soft sm:flex">
              <MessageCircle className="anim-wiggle h-5 w-5 text-success" /> “sem cebola”
            </div>
            <div
              className="anim-float absolute -bottom-6 -right-4 hidden items-center gap-2 rounded-2xl bg-brand-gradient px-4 py-3 text-sm font-semibold text-primary-foreground shadow-brand sm:flex"
              style={{ animationDelay: "1.2s" }}
            >
              <ChefHat className="h-5 w-5" /> Cozinha
            </div>
          </div>
        </Reveal>
      </div>
      <svg className="absolute -bottom-px left-0 block h-20 w-full text-background" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 30s480 40 720 0v50z" />
      </svg>
    </section>
  );
}

const steps = [
  {
    icon: MessageCircle,
    title: "O cliente pede pelo WhatsApp",
    text: "Ele escolhe um hambúrguer, pede sem cebola e confirma o pedido com o Léo.",
  },
  {
    icon: LayoutList,
    title: "O pedido aparece na fila do restaurante",
    text: "A equipe vê de onde ele veio, quais são os itens e o que o cliente pediu de diferente.",
  },
  {
    icon: ChefHat,
    title: "A cozinha recebe a instrução de preparo",
    text: "A observação acompanha o pedido. A equipe pode preparar e embalar sem voltar à conversa para conferir.",
  },
];

function Steps() {
  return (
    <section className="relative bg-background py-24">
      <div className="absolute inset-x-0 top-0 h-full bg-dots opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-[1180px] px-5">
        <Reveal className="max-w-3xl">
          <Tag>Do WhatsApp à cozinha</Tag>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-[2.6rem]">
            O cliente escreve “sem cebola”. A cozinha recebe a observação.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            No horário de pico, sua equipe já tem pedidos para preparar, embalar e despachar. Veja como um pedido do
            WhatsApp entra na operação sem precisar ser digitado de novo.
          </p>
        </Reveal>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <li className="group relative h-full rounded-[24px] border border-border bg-background p-8 shadow-soft transition-transform hover:-translate-y-1.5">
                <span className="absolute right-6 top-5 text-6xl font-extrabold text-navy/[0.06]">{i + 1}</span>
                <span className="icon-pop grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand-dark">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-navy">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                <div className="mt-6 h-1 w-12 rounded-full bg-brand-gradient transition-all duration-500 group-hover:w-24" />
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12 flex justify-center">
          <CtaButton />
        </Reveal>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    {
      icon: Package,
      title: "Saiba o que chegou sem abrir cada aplicativo",
      text: "Veja no painel de onde veio cada pedido e acompanhe seu andamento. iFood, 99Food e outros canais compatíveis podem entrar na mesma fila, conforme as integrações configuradas no restaurante.",
    },
    {
      icon: MapPin,
      title: "Compartilhe o rastreio quando o pedido sair",
      text: "Com o rastreio habilitado, seu restaurante pode compartilhar um link para o cliente acompanhar a entrega. Quando quiser saber onde está o pedido, ele já terá onde consultar.",
    },
  ];
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <Reveal className="text-center">
          <Tag>Rotina do restaurante</Tag>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-[2.6rem]">
            Do pedido à entrega, veja o que muda na sua rotina
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 150}>
              <article className="group relative h-full overflow-hidden rounded-[28px] border border-border bg-background p-10 shadow-soft">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-soft transition-transform duration-700 group-hover:scale-125" />
                <span className="icon-pop relative grid h-16 w-16 place-items-center rounded-2xl bg-hero text-brand shadow-soft">
                  <it.icon className={`h-8 w-8 ${i === 1 ? "anim-float" : ""}`} />
                </span>
                <h3 className="relative mt-7 text-2xl font-bold text-navy">{it.title}</h3>
                <p className="relative mt-4 leading-relaxed text-muted-foreground">{it.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Switching() {
  const qs = [
    {
      icon: Repeat,
      q: "Vou precisar trocar tudo de uma vez?",
      a: "Você pode começar pelos módulos que resolvem o problema mais urgente do seu restaurante. Na demonstração, confira o que precisa ser configurado para começar.",
    },
    {
      icon: Plug,
      q: "Funciona com os canais que eu já uso?",
      a: "Confira quais canais do seu restaurante podem entrar na fila única e o que sua equipe consegue acompanhar em cada integração.",
    },
    {
      icon: Bot,
      q: "O Léo só envia o link do cardápio?",
      a: "O Léo monta o pedido, confere os dados de entrega e a forma de pagamento, e registra na fila depois que o cliente confirma. Sua equipe pode assumir a conversa quando precisar.",
    },
    {
      icon: Clock,
      q: "Posso testar antes de contratar?",
      a: "O Delivery Maxx oferece 7 dias de teste sem cartão quando aplicável ao plano e à implantação combinada para seu restaurante.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-hero py-24 text-primary-foreground">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="anim-blob absolute -left-32 top-10 h-80 w-80 bg-brand/20 blur-3xl" />
      <div className="relative mx-auto max-w-[1180px] px-5">
        <Reveal className="max-w-3xl">
          <Tag dark>Migração</Tag>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.6rem]">
            Já usa um sistema? Saiba o que mudará antes da troca.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {qs.map((x, i) => (
            <Reveal key={x.q} delay={i * 100}>
              <div className="group h-full rounded-[24px] border border-primary-foreground/12 bg-primary-foreground/[0.05] p-8 backdrop-blur transition-colors hover:border-brand/50 hover:bg-primary-foreground/[0.08]">
                <span className="icon-pop grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient shadow-brand">
                  <x.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{x.q}</h3>
                <p className="mt-3 leading-relaxed text-primary-foreground/70">{x.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const options = [
  "Já uso um sistema de gestão e estou avaliando trocar",
  "Uso ferramentas separadas e quero reunir os pedidos",
  "Organizo os pedidos manualmente",
  "Estou começando a operar delivery",
];

function DemoForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const input =
    "w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-foreground outline-hidden transition focus:border-brand focus:bg-background focus:ring-4 focus:ring-brand/15";
  return (
    <section id="demonstracao" className="scroll-mt-20 bg-background py-24">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <Tag>Demonstração</Tag>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-[2.6rem]">
            Solicite uma demonstração do Delivery Maxx
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Conte como seu restaurante recebe pedidos hoje. Assim, a conversa pode começar pelos canais que você já usa e
            pelo ponto da operação que quer resolver.
          </p>
          <div className="mt-10 hidden rounded-[24px] bg-hero p-6 text-primary-foreground lg:block">
            <img src={logo.url} alt="" className="h-12 w-auto" width={134} height={48} loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="rounded-[28px] border border-border bg-background p-7 shadow-soft sm:p-10">
            {sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-success/10 text-success anim-float">
                  <CheckCircle2 className="h-10 w-10" />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand-dark">
                  Confirmação após o cadastro
                </p>
                <h3 className="mt-2 text-2xl font-bold text-navy">Sua solicitação foi recebida.</h3>
                <p className="mt-3 text-muted-foreground">
                  Obrigado pelo interesse no Delivery Maxx. Sua solicitação de demonstração foi registrada.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-semibold text-navy">
                    Seu nome
                    <input required name="nome" className={`${input} mt-2`} />
                  </label>
                  <label className="block text-sm font-semibold text-navy">
                    Nome do restaurante
                    <input required name="restaurante" className={`${input} mt-2`} />
                  </label>
                </div>
                <label className="block text-sm font-semibold text-navy">
                  WhatsApp com DDD
                  <input required type="tel" name="whatsapp" placeholder="(11) 90000-0000" className={`${input} mt-2`} />
                </label>
                <fieldset>
                  <legend className="text-sm font-semibold text-navy">Como você organiza seus pedidos hoje?</legend>
                  <div className="mt-3 grid gap-2.5">
                    {options.map((o, i) => (
                      <label
                        key={o}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-border px-4 py-3.5 text-sm text-foreground transition hover:border-brand/50 has-[:checked]:border-brand has-[:checked]:bg-brand-soft"
                      >
                        <input type="radio" name="organizacao" value={o} required={i === 0} className="accent-[var(--brand)]" />
                        {o}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-primary-foreground shadow-brand transition-transform hover:-translate-y-0.5"
                >
                  Solicitar demonstração
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const faqs = [
    {
      q: "Posso usar a marca do meu restaurante no cardápio?",
      a: "Sim. O cardápio próprio pode ser personalizado com a identidade do restaurante, além de fotos, categorias e opções dos produtos.",
    },
    {
      q: "Como o cliente acompanha a entrega?",
      a: "Quando o rastreio está habilitado, o restaurante pode compartilhar um link para o cliente acompanhar o pedido.",
    },
  ];
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal className="text-center">
          <Tag>FAQ</Tag>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-navy sm:text-[2.6rem]">Dúvidas frequentes</h2>
        </Reveal>
        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 100}>
              <details className="group rounded-[20px] border border-border bg-background p-6 shadow-soft open:border-brand/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-navy">
                  {f.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-dark transition-transform group-open:rotate-180">
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <CtaButton />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-3 py-10 text-primary-foreground/60">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <img src={logo.url} alt="Delivery Maxx" className="h-9 w-auto" width={101} height={36} loading="lazy" />
        <p className="text-xs">© {new Date().getFullYear()} Delivery Maxx</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main>
        <Hero />
        <Steps />
        <Benefits />
        <Switching />
        <DemoForm />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
