import { html, useMemo, useState } from '../lib.js';
import { navigation, serviceCards, steps, differentials, stats, testimonials, faqItems } from '../data/siteContent.js';
import { Icon } from './icons.js';

const iconPaths = {
  spark: 'M12 3l1.9 4.7L19 9.6l-4.1 3.1 1.5 5.1L12 15l-4.4 2.8 1.5-5.1L5 9.6l5.1-1.9L12 3z',
  route: 'M9 6.75A2.25 2.25 0 1 1 4.5 6.75A2.25 2.25 0 0 1 9 6.75ZM19.5 17.25a2.25 2.25 0 1 1-4.5 0a2.25 2.25 0 0 1 4.5 0ZM7 8.5c1.5 4 4.5 5 9 7',
  store: 'M4 7l1.2-3h13.6L20 7M5 9h14v10H5z M9 13h6',
  truck: 'M3 7h11v8H3z M14 10h3l3 3v2h-2 M7 18a1.5 1.5 0 1 0 0 .01M17 18a1.5 1.5 0 1 0 0 .01',
  box: 'M12 3l8 4.5-8 4.5-8-4.5L12 3zm8 4.5V16.5L12 21l-8-4.5V7.5',
  briefcase: 'M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7m-11 2h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9z',
  calendar: 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1z',
  shield: 'M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0a9 9 0 0 1 18 0z',
  chart: 'M5 19V9m7 10V5m7 14v-7',
  users: 'M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1m16-8a3 3 0 1 1-6 0a3 3 0 0 1 6 0ZM10 11a3 3 0 1 1-6 0a3 3 0 0 1 6 0Zm9 8v-1a4 4 0 0 0-3-3.87',
  wallet: 'M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5v-9ZM16 12h4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 13l4 4L19 7',
  phone: 'M5 4h4l2 5-2.5 1.5a16 16 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2h-1C9.8 21 3 14.2 3 6V5a1 1 0 0 1 1-1z',
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  arrow: 'M5 12h14m-5-5 5 5-5 5',
  pin: 'M12 21c4-4.5 6-8 6-11a6 6 0 1 0-12 0c0 3 2 6.5 6 11zm0-8.5a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5z'
};

const sectionTitle = (eyebrow, title, description, align = 'left') => html`
  <div className=${`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    <span className="mb-4 inline-flex rounded-full border border-brand-600/20 bg-brand-600/10 px-4 py-1 text-sm font-semibold text-brand-700">${eyebrow}</span>
    <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">${title}</h2>
    <p className="mt-4 text-lg leading-8 text-slate-600">${description}</p>
  </div>
`;

const Header = () => {
  const [open, setOpen] = useState(false);
  return html`
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-white sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3 text-xl font-extrabold tracking-tight">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-700/20">iF</span>
          iFrete
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          ${navigation.map((item) => html`<a className="transition hover:text-brand-400" href=${item.href}>${item.label}</a>`)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="#motoristas" className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-brand-400 hover:text-brand-300">Quero ser motorista</a>
          <a href="#simulacao" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-950 transition hover:-translate-y-0.5 hover:bg-brand-400 hover:text-brand-950">Solicitar Frete</a>
        </div>
        <button className="inline-flex rounded-full border border-white/15 p-2 lg:hidden" onClick=${() => setOpen(!open)} aria-label="Abrir menu">
          <${Icon} path=${open ? iconPaths.x : iconPaths.menu} className="h-5 w-5" />
        </button>
      </div>
      ${open && html`
        <div className="border-t border-white/10 bg-brand-950 px-4 py-4 text-white lg:hidden">
          <div className="flex flex-col gap-4">
            ${navigation.map((item) => html`<a className="text-sm font-medium" href=${item.href} onClick=${() => setOpen(false)}>${item.label}</a>`)}
            <a href="#simulacao" className="rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-brand-950">Solicitar Frete</a>
            <a href="#motoristas" className="rounded-full border border-white/15 px-5 py-3 text-center text-sm font-semibold">Quero ser motorista</a>
          </div>
        </div>
      `}
    </header>
  `;
};

const Hero = () => html`
  <section id="inicio" className="relative overflow-hidden bg-hero-grid text-white">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.12),transparent_25%)]"></div>
    <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
      <div className="relative z-10">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 shadow-lg shadow-black/10">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
          logística urbana inteligente para hoje
        </div>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Precisa levar algo grande hoje? <span className="text-brand-400">chama o iFrete</span>.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Retirou na loja? Comprou na OLX? Precisa levar hoje? O iFrete resolve com motoristas parceiros, veículos sob medida e acompanhamento em tempo real.</p>
        <div className="mt-8 grid gap-4 rounded-[28px] border border-white/10 bg-white/10 p-4 shadow-soft backdrop-blur xl:max-w-2xl sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-2xl bg-white/90 p-4 text-brand-950">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500"><${Icon} path=${iconPaths.pin} className="h-4 w-4" /> Origem</div>
            <div className="font-semibold">Loja Fast Decor • Moema</div>
          </div>
          <div className="mx-auto rounded-full border border-white/15 bg-brand-600/30 p-3"><${Icon} path=${iconPaths.route} className="h-5 w-5" /></div>
          <div className="rounded-2xl bg-white/90 p-4 text-brand-950">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500"><${Icon} path=${iconPaths.pin} className="h-4 w-4" /> Destino</div>
            <div className="font-semibold">Apartamento • Vila Mariana</div>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#simulacao" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-base font-bold text-brand-950 transition hover:-translate-y-0.5 hover:bg-brand-400">Calcular frete</a>
          <a href="#contato" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-base font-bold transition hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-600/20">Agendar agora</a>
        </div>
        <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Frete rápido para o que não cabe no seu carro</span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Comprou, retirou, entregou</span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Do marketplace até sua casa</span>
        </div>
      </div>
      <div className="relative z-10">
        <div className="animate-pulseGlow rounded-[32px] border border-white/10 bg-slate-950/30 p-5 shadow-soft">
          <div className="rounded-[28px] bg-slate-50 p-5 text-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Central de despacho</p>
                <h3 className="mt-2 text-2xl font-extrabold">Seu frete visível do pedido à entrega.</h3>
              </div>
              <div className="rounded-2xl bg-emerald-100 px-3 py-2 text-sm font-bold text-emerald-700">online</div>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[24px] bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 p-5 text-white shadow-card">
                <div className="flex items-center justify-between text-sm text-white/70">
                  <span>Mapa operacional</span>
                  <span>ETA 37 min</span>
                </div>
                <div className="relative mt-4 h-64 overflow-hidden rounded-[20px] border border-white/10 bg-[linear-gradient(135deg,#082341_0%,#0d2f5b_40%,#123f81_100%)]">
                  <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:32px_32px]"></div>
                  <div className="absolute left-8 top-10 rounded-full bg-emerald-400 px-3 py-1 text-xs font-bold text-emerald-950">Coleta iniciada</div>
                  <div className="absolute bottom-8 right-8 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-950">Entrega programada</div>
                  <div className="absolute left-12 top-16 h-3 w-3 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.15)]"></div>
                  <div className="absolute left-[25%] top-[30%] h-48 w-48 rounded-full border border-dashed border-brand-400/40"></div>
                  <div className="absolute left-[28%] top-[35%] h-2/5 w-2/5 rounded-full border border-dashed border-white/20"></div>
                  <div className="absolute right-14 top-24 h-3 w-3 rounded-full bg-brand-400 shadow-[0_0_0_8px_rgba(45,212,191,0.15)]"></div>
                  <div className="absolute left-[18%] top-[28%] h-[2px] w-[54%] rotate-[22deg] bg-gradient-to-r from-white via-brand-400 to-transparent"></div>
                  <div className="absolute bottom-10 left-8 rounded-3xl bg-white/10 p-4 backdrop-blur animate-floaty">
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-brand-400/20 p-3 text-brand-400"><${Icon} path=${iconPaths.truck} className="h-7 w-7" /></div>
                      <div>
                        <div className="font-bold">Van utilitária</div>
                        <div className="text-xs text-white/70">Motorista chegando em 6 min</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                ${[
                  ['Veículo ideal', 'Van, utilitário, picape e caminhão leve sob demanda.', 'truck'],
                  ['Carga protegida', 'Itens grandes, delicados e entregas urgentes com transparência.', 'shield'],
                  ['Rota inteligente', 'Despacho ágil para pessoas, lojas e operações recorrentes.', 'spark']
                ].map(([title, text, icon]) => html`
                  <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-card transition duration-300 hover:-translate-y-1">
                    <div className="mb-3 inline-flex rounded-2xl bg-brand-600/10 p-3 text-brand-700"><${Icon} path=${iconPaths[icon]} className="h-6 w-6" /></div>
                    <h4 className="text-lg font-bold">${title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">${text}</p>
                  </div>
                `)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

const cardsWithIcons = [
  'store', 'spark', 'box', 'truck', 'briefcase', 'calendar'
];

const App = () => {
  const services = useMemo(() => serviceCards.map((item, index) => ({ ...item, icon: cardsWithIcons[index] })), []);
  const [openFaq, setOpenFaq] = useState(0);

  return html`
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <${Header} />
      <main>
        <${Hero} />

        <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          ${sectionTitle('Como funciona', 'Uma experiência simples para mover o que importa.', 'Da solicitação ao recebimento, o iFrete combina conveniência de app com operação profissional para entregas urgentes e fretes agendados.', 'center')}
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            ${steps.map(([title, text], index) => html`
              <article className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-2 hover:border-brand-300 hover:shadow-soft">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 text-xl font-extrabold text-brand-700">0${index + 1}</div>
                <h3 className="text-xl font-bold">${title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">${text}</p>
              </article>
            `)}
          </div>
        </section>

        <section id="servicos" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            ${sectionTitle('Serviços', 'Soluções sob demanda para toda a jornada do seu frete.', 'Do marketplace até a última milha corporativa, o iFrete entrega agilidade operacional com a cara de uma startup pronta para escalar.')}
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              ${services.map((item) => html`
                <article className="group rounded-[30px] border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:bg-white hover:shadow-soft">
                  <div className="mb-5 inline-flex rounded-2xl bg-brand-950 p-4 text-white transition group-hover:bg-brand-600"><${Icon} path=${iconPaths[item.icon]} className="h-6 w-6" /></div>
                  <h3 className="text-xl font-bold text-slate-950">${item[0]}</h3>
                  <p className="mt-3 leading-7 text-slate-600">${item[1]}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">Saiba mais <${Icon} path=${iconPaths.arrow} className="h-4 w-4" /></div>
                </article>
              `)}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div>
              ${sectionTitle('Diferenciais', 'Frete inteligente com confiança de operação real.', 'Criamos uma experiência visual e operacional que transmite velocidade, previsibilidade e segurança para cada coleta e entrega.')}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                ${differentials.map((item) => html`
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-card">
                    <div className="mb-3 inline-flex rounded-full bg-emerald-100 p-2 text-emerald-600"><${Icon} path=${iconPaths.check} className="h-4 w-4" /></div>
                    <p className="font-semibold text-slate-800">${item}</p>
                  </div>
                `)}
              </div>
            </div>
            <div id="simulacao" className="rounded-[32px] bg-brand-950 p-8 text-white shadow-soft">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-brand-300">Simulação pronta para integração futura</span>
                <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300">UX validada</span>
              </div>
              <h3 className="mt-6 text-3xl font-extrabold">Calcule um frete em segundos.</h3>
              <p className="mt-3 max-w-xl text-slate-300">Preencha os campos abaixo para simular a operação. A estrutura já está preparada para receber regras de preço, disponibilidade e integrações.</p>
              <form className="mt-8 grid gap-4 md:grid-cols-2">
                ${['Origem', 'Destino', 'Tipo de item', 'Tamanho da carga', 'Tipo de veículo'].map((label, index) => html`
                  <label className=${`flex flex-col gap-2 ${index === 4 ? 'md:col-span-2' : ''}`}>
                    <span className="text-sm font-semibold text-slate-300">${label}</span>
                    <input className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3.5 text-white outline-none ring-0 placeholder:text-slate-400 focus:border-brand-400" placeholder=${label === 'Tipo de veículo' ? 'Ex: picape, van ou caminhão leve' : `Informe ${label.toLowerCase()}`} />
                  </label>
                `)}
                <button type="button" className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-400 px-6 py-4 text-base font-bold text-brand-950 transition hover:-translate-y-0.5 hover:bg-white md:col-span-2">Simular valor</button>
              </form>
            </div>
          </div>
        </section>

        <section id="empresas" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
            <div className="rounded-[32px] bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 p-8 text-white shadow-soft">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-brand-300">Para empresas</span>
              <h3 className="mt-6 text-3xl font-extrabold">A logística urbana sob demanda que acompanha o ritmo da sua operação.</h3>
              <p className="mt-4 max-w-2xl text-slate-200">Tenha coletas rápidas, entregas de última milha, apoio logístico para lojas e rotinas corporativas com um parceiro flexível, tecnológico e pronto para crescer com seu negócio.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                ${[
                  ['Coletas rápidas', 'Retiradas em estoque, lojas e centros urbanos.'],
                  ['Última milha', 'Entrega para cliente final com agilidade e rastreio.'],
                  ['Suporte logístico', 'Picos operacionais atendidos sem estrutura fixa.'],
                  ['Contratos corporativos', 'Operação recorrente com atendimento consultivo.']
                ].map(([title, text]) => html`
                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-5 backdrop-blur">
                    <h4 className="font-bold">${title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-200">${text}</p>
                  </div>
                `)}
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="rounded-[30px] border border-slate-200 bg-slate-50 p-8 shadow-card">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Operação B2B</p>
                <h3 className="mt-4 text-3xl font-extrabold">Mais previsibilidade para sua loja, marketplace ou time comercial.</h3>
                <p className="mt-4 text-lg leading-8 text-slate-600">O iFrete nasce com proposta de plataforma real: gestão enxuta, despacho rápido, jornadas claras e camada de atendimento para negócios que precisam de logística inteligente.</p>
                <div className="mt-8 space-y-4">
                  ${[
                    ['Atendimento para varejo e revenda', 'briefcase'],
                    ['Cobertura para operações urgentes', 'clock'],
                    ['Painéis e estrutura pronta para expansão', 'chart']
                  ].map(([item, icon]) => html`
                    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="rounded-2xl bg-brand-600/10 p-3 text-brand-700"><${Icon} path=${iconPaths[icon]} className="h-5 w-5" /></div>
                      <div className="font-semibold text-slate-800">${item}</div>
                    </div>
                  `)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="motoristas" className="py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div>
              ${sectionTitle('Para motoristas', 'Ganhos flexíveis para quem quer rodar com autonomia.', 'Cadastre seu utilitário, van, picape ou caminhão leve e receba oportunidades sob demanda, com jornadas mais inteligentes e cadastro simples.')}
              <div className="mt-8 grid gap-4">
                ${[
                  'Ganhos flexíveis e corridas sob demanda',
                  'Cadastro simples com validação digital',
                  'Escolha do veículo compatível com seu perfil',
                  'Autonomia para aceitar corridas e organizar sua agenda'
                ].map((item) => html`
                  <div className="flex items-center gap-4 rounded-[24px] border border-slate-200 bg-white p-5 shadow-card">
                    <div className="rounded-full bg-brand-600/10 p-2 text-brand-700"><${Icon} path=${iconPaths.check} className="h-4 w-4" /></div>
                    <p className="font-semibold text-slate-700">${item}</p>
                  </div>
                `)}
              </div>
              <a href="#contato" className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-950 px-6 py-3.5 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-700">Cadastrar como parceiro</a>
            </div>
            <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
              <div className="grid gap-5 sm:grid-cols-2">
                ${[
                  ['+R$ 4.800/mês', 'Potencial estimado para parceiros ativos'],
                  ['Cadastro em minutos', 'Processo pensado para começar rápido'],
                  ['Veículos diversos', 'Utilitário, van, picape e caminhão leve'],
                  ['Rotina sob demanda', 'Aceite corridas de acordo com sua disponibilidade']
                ].map(([value, label]) => html`
                  <div className="rounded-[24px] bg-slate-50 p-5">
                    <div className="text-2xl font-extrabold text-brand-950">${value}</div>
                    <div className="mt-2 text-sm leading-6 text-slate-600">${label}</div>
                  </div>
                `)}
              </div>
              <div className="mt-6 rounded-[28px] bg-gradient-to-br from-brand-600 to-brand-400 p-6 text-brand-950">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white/50 p-3"><${Icon} path=${iconPaths.users} className="h-6 w-6" /></div>
                  <div>
                    <div className="text-lg font-extrabold">Comunidade em expansão</div>
                    <div className="text-sm font-medium">Parceiros escolhendo uma logística urbana mais organizada.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="registros" className="bg-brand-950 py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            ${sectionTitle('Registros', 'Números que deixam a operação com cara de produto validado.', 'Indicadores fictícios para apresentação de conceito, reforçando tração, eficiência e potencial de escala do iFrete.', 'center')}
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              ${stats.map(([value, label]) => html`
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                  <div className="text-4xl font-extrabold text-brand-400">${value}</div>
                  <div className="mt-2 text-sm font-medium text-slate-200">${label}</div>
                </div>
              `)}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            ${sectionTitle('Depoimentos', 'Quem usa percebe a diferença entre improviso e logística inteligente.', 'Criamos provas sociais fictícias para dar profundidade à narrativa comercial da landing page.', 'center')}
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              ${testimonials.map((item) => html`
                <article className="rounded-[30px] border border-slate-200 bg-slate-50 p-6 shadow-card">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-950 text-lg font-bold text-white">${item.initials}</div>
                    <div>
                      <h3 className="font-bold text-slate-950">${item.name}</h3>
                      <p className="text-sm text-slate-500">${item.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-base leading-8 text-slate-600">“${item.text}”</p>
                </article>
              `)}
            </div>
          </div>
        </section>

        <section id="faq" className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            ${sectionTitle('FAQ', 'Dúvidas frequentes para acelerar a decisão.', 'Perguntas essenciais sobre operação, agendamento, itens transportados e cadastro de motoristas.', 'center')}
            <div className="mt-12 space-y-4">
              ${faqItems.map(([question, answer], index) => html`
                <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-card">
                  <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" onClick=${() => setOpenFaq(openFaq === index ? -1 : index)}>
                    <span className="text-lg font-bold text-slate-950">${question}</span>
                    <span className="rounded-full bg-brand-600/10 p-2 text-brand-700"><${Icon} path=${openFaq === index ? iconPaths.x : iconPaths.arrow} className="h-4 w-4" /></span>
                  </button>
                  ${openFaq === index && html`<div className="px-6 pb-6 text-base leading-7 text-slate-600">${answer}</div>`}
                </div>
              `)}
            </div>
          </div>
        </section>

        <section id="contato" className="pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-[36px] bg-gradient-to-r from-brand-950 via-brand-900 to-brand-700 p-8 text-white shadow-soft md:p-12">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-brand-300">CTA final</span>
                  <h2 className="mt-6 text-4xl font-extrabold tracking-tight">Sua entrega grande não precisa esperar amanhã.</h2>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200">Pedir frete, agendar coleta ou estruturar uma operação empresarial pode ser simples. O iFrete foi desenhado para parecer — e agir — como um produto de verdade.</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#simulacao" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-base font-bold text-brand-950 transition hover:-translate-y-0.5 hover:bg-brand-400">Pedir meu frete</a>
                    <a href="mailto:contato@ifrete.com.br" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-base font-bold transition hover:-translate-y-0.5 hover:border-brand-400">Falar com um consultor</a>
                  </div>
                </div>
                <div className="rounded-[30px] border border-white/10 bg-white/10 p-6 backdrop-blur">
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-3"><${Icon} path=${iconPaths.mail} className="h-5 w-5 text-brand-300" /> contato@ifrete.com.br</div>
                    <div className="flex items-center gap-3"><${Icon} path=${iconPaths.phone} className="h-5 w-5 text-brand-300" /> (11) 4000-2026</div>
                    <div className="flex items-center gap-3"><${Icon} path=${iconPaths.pin} className="h-5 w-5 text-brand-300" /> Atendimento inicial em capitais e regiões metropolitanas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-brand-950">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">iF</span>
              iFrete
            </div>
            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-600">Logística sob demanda para pessoas e empresas com aparência, narrativa e estrutura de startup pronta para lançamento.</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Links rápidos</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              ${navigation.map((item) => html`<a className="block transition hover:text-brand-700" href=${item.href}>${item.label}</a>`)}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Redes e contato</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <a className="block transition hover:text-brand-700" href="#">Instagram</a>
              <a className="block transition hover:text-brand-700" href="#">LinkedIn</a>
              <a className="block transition hover:text-brand-700" href="#">WhatsApp</a>
              <a className="block transition hover:text-brand-700" href="mailto:contato@ifrete.com.br">contato@ifrete.com.br</a>
              <a className="block transition hover:text-brand-700" href="tel:+551140002026">(11) 4000-2026</a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Legal</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <a className="block transition hover:text-brand-700" href="#">Política de privacidade</a>
              <a className="block transition hover:text-brand-700" href="#">Termos de uso</a>
              <p>© 2026 iFrete. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `;
};

export default App;
