import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleArrowOutUpRight,
  Layers3,
  Menu,
  MoveUpRight,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import logoUrl from "@/assets/rubberailabs_logo.png";
import { ContactDialog } from "@/components/ContactDialog";

const TITLE = "러버아이랩스 | SaaS 성장 파트너";
const DESCRIPTION =
  "러버아이랩스는 Salesforce, M365 Dynamics 등 SaaS 솔루션 도입을 위한 전문 인력을 연결합니다.";
const HERO_IMAGE =
  "https://images.pexels.com/photos/36312549/pexels-photo-36312549.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const serviceCards = [
  {
    number: "01",
    title: "전문 인력 제공",
    description: "프로젝트의 속도와 방향에 맞춰 필요한 역량을 가진 인력을 연결합니다.",
    icon: UsersRound,
  },
  {
    number: "02",
    title: "SaaS 도입 지원",
    description: "Salesforce와 M365 Dynamics 도입 여정에 맞는 실무 인력을 제안합니다.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "유연한 협업",
    description: "조직의 상황을 이해하고, 프로젝트가 안정적으로 이어지도록 함께합니다.",
    icon: CircleArrowOutUpRight,
  },
];

const focusPoints = [
  "Salesforce 기반 업무 혁신",
  "M365 Dynamics 도입 및 운영",
  "프로젝트 맞춤형 전문 인력",
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-cream text-ink">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#top" className="flex items-center gap-3" onClick={closeMenu}>
            <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/10 md:h-20 md:w-20">
              <img
                src={logoUrl}
                alt="러버아이랩스 로고"
                className="h-full w-full scale-150 object-contain"
              />
            </span>
            <span className="text-sm font-semibold tracking-[0.16em] text-white">
              Rubber AI Labs
            </span>
          </a>

          <nav
            className="hidden items-center gap-9 text-sm text-white/70 md:flex"
            aria-label="주요 메뉴"
          >
            <a className="transition-colors hover:text-white" href="#about">
              About
            </a>
            <a className="transition-colors hover:text-white" href="#services">
              Services
            </a>
            <a className="transition-colors hover:text-white" href="#contact">
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-white hover:bg-white hover:text-forest md:flex"
            onClick={() => setContactOpen(true)}
          >
            함께 시작하기 <ArrowUpRight size={16} strokeWidth={1.8} />
          </button>

          <button
            className="rounded-full border border-white/25 p-2 text-white md:hidden"
            type="button"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            className="mx-6 rounded-2xl border border-white/10 bg-forest/95 p-3 shadow-2xl md:hidden"
            aria-label="모바일 메뉴"
          >
            <a
              className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10"
              href="#about"
              onClick={closeMenu}
            >
              About
            </a>
            <a
              className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10"
              href="#services"
              onClick={closeMenu}
            >
              Services
            </a>
            <a
              className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10"
              href="#contact"
              onClick={closeMenu}
            >
              Contact
            </a>
            <button
              type="button"
              className="mt-1 flex w-full items-center justify-between rounded-xl bg-mint px-4 py-3 text-sm font-semibold text-forest"
              onClick={() => {
                closeMenu();
                setContactOpen(true);
              }}
            >
              함께 시작하기 <ArrowUpRight size={16} strokeWidth={1.8} />
            </button>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative flex min-h-[720px] items-end overflow-hidden bg-forest pb-20 pt-36 md:min-h-[800px] md:pb-28">
          <img
            className="hero-tree absolute right-0 top-0 h-full w-[58%] object-cover object-center opacity-25"
            src={HERO_IMAGE}
            fetchPriority="high"
            alt="고무나무 숲의 풍경"
          />
          <div className="hero-tree-shade absolute inset-0" />
          <div className="hero-grid absolute inset-0 opacity-30" />
          <div className="absolute -right-48 -top-56 h-[680px] w-[680px] rounded-full border border-mint/15" />
          <div className="absolute -right-24 -top-32 h-[470px] w-[470px] rounded-full border border-mint/10" />
          <div className="absolute bottom-[-170px] right-[18%] h-[420px] w-[420px] rounded-full bg-mint/10 blur-3xl" />
          <div className="absolute left-[8%] top-[36%] hidden h-2 w-2 rounded-full bg-mint md:block" />
          <div className="absolute left-[18%] top-[23%] hidden h-1.5 w-1.5 rounded-full bg-sage/60 md:block" />

          <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-10">
            <div className="max-w-3xl">
              <p className="mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-mint">
                <span className="h-px w-10 bg-mint" /> SaaS talent partner
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.05em] text-white sm:text-6xl lg:text-[78px]">
                기술과 사람을 잇는
                <br />
                <span className="text-mint">성장의 연결</span>
              </h1>
              <p className="mt-8 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
                러버아이랩스는 SaaS 솔루션 도입에 필요한 전문 인력을 연결하고,
                <br className="hidden sm:block" />
                기업의 다음 성장을 함께 설계합니다.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-forest transition-all hover:bg-white"
                >
                  협업 문의하기
                  <ArrowUpRight
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    size={17}
                  />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
                >
                  우리가 하는 일 <ChevronDown size={16} />
                </a>
              </div>
            </div>

            <div className="relative hidden justify-end lg:flex">
              <div className="hero-card flex h-[320px] w-[280px] flex-col justify-between rounded-[28px] border border-white/15 bg-white/[0.07] p-7 backdrop-blur-xs">
                <div className="flex items-center justify-between">
                  <Sparkles className="text-mint" size={22} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-[0.24em] text-white/35">
                    since 2022
                  </span>
                </div>
                <div>
                  <p className="text-sm leading-6 text-white/55">우리가 만드는 변화는</p>
                  <p className="mt-2 text-2xl font-medium leading-tight tracking-tight text-white">
                    더 나은 일의
                    <br />
                    방식에서 시작됩니다.
                  </p>
                </div>
                <div className="flex items-end justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-white/40">Rubber AI Labs</span>
                  <MoveUpRight className="text-mint" size={18} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-cream py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
            <div>
              <p className="section-label">Who we are</p>
              <h2 className="mt-5 max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em] text-forest sm:text-4xl">
                필요한 곳에,
                <br />
                정확한 전문성을
              </h2>
            </div>
            <div className="max-w-2xl lg:pt-8">
              <p className="text-xl leading-9 tracking-[-0.02em] text-ink/80 sm:text-2xl sm:leading-10">
                좋은 솔루션은 좋은 사람을 만났을 때 비로소 현실이 됩니다. 러버아이랩스는 기업의
                목표와 현장의 맥락을 이해하고, SaaS 도입을 움직이는 사람을 연결합니다.
              </p>
              <p className="mt-7 text-base leading-8 text-ink/55">
                Salesforce, M365 Dynamics와 같은 글로벌 솔루션을 조직에 맞게 도입할 수 있도록
                프로젝트에 필요한 역량과 경험을 가진 인력을 함께 찾아갑니다.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="bg-sand py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="section-label">What we do</p>
                <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] text-forest sm:text-4xl">
                  성장을 위한 실무를
                  <br />
                  차분하게, 단단하게
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-7 text-ink/55 md:text-right">
                각자의 전문성을 하나의 목표로 모아
                <br />
                프로젝트의 다음 장면을 만듭니다.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {serviceCards.map(({ number, title, description, icon: Icon }) => (
                <article
                  key={number}
                  className="service-card group min-h-[285px] rounded-[24px] border border-ink/10 bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-xl hover:shadow-forest/5 sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-sm font-medium text-ink/35">{number}</span>
                    <div className="rounded-full bg-sage/15 p-3 text-forest transition-colors group-hover:bg-forest group-hover:text-mint">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                  </div>
                  <div className="mt-20">
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-forest">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ink/55">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-10">
            <div className="relative overflow-hidden rounded-[28px] bg-forest p-8 sm:p-12">
              <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-mint/20" />
              <div className="absolute -bottom-32 -left-12 h-64 w-64 rounded-full bg-mint/10 blur-2xl" />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.24em] text-mint">Our focus</p>
                <p className="mt-10 max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                  복잡한 도입을
                  <br />
                  명확한 다음 단계로
                </p>
                <div className="mt-12 space-y-4 border-t border-white/15 pt-6">
                  {focusPoints.map((point) => (
                    <div key={point} className="flex items-center gap-3 text-sm text-white/70">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint text-forest">
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p className="section-label">Our principle</p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-forest sm:text-4xl">
                빠르게보다,
                <br />
                제대로 함께
              </h2>
              <p className="mt-7 max-w-md text-base leading-8 text-ink/60">
                프로젝트마다 필요한 답은 다릅니다. 러버아이랩스는 정해진 방식보다 지금의 비즈니스에
                맞는 방식으로, 시작부터 운영까지 오래 바라보며 함께합니다.
              </p>
              <div className="mt-10 h-px max-w-md bg-ink/10" />
              <p className="mt-5 text-sm font-medium text-forest">
                Better systems. Better people. Better work.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-forest px-6 py-24 md:py-32 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-mint">
                  Start a conversation
                </p>
                <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-white sm:text-6xl">
                  다음 성장을 위한
                  <br />
                  <span className="text-mint">첫 대화</span>를 시작해보세요.
                </h2>
              </div>
              <div className="lg:pb-2">
                <p className="max-w-sm text-base leading-8 text-white/55">
                  SaaS 도입과 전문 인력에 대해 궁금한 점이 있다면 편하게 이야기해주세요.
                </p>
                <a
                  href="mailto:admin@rubberailabs.com"
                  className="group mt-8 inline-flex items-center gap-3 border-b border-mint/60 pb-2 text-sm font-medium text-mint transition-colors hover:border-white hover:text-white"
                >
                  admin@rubberailabs.com
                  <ArrowUpRight
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    size={17}
                  />
                </a>
              </div>
            </div>
            <div className="mt-20 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 text-xs text-white/35 sm:flex-row">
              <span>© {new Date().getFullYear()} Rubber AI Labs. All rights reserved.</span>
              <span>주식회사 러버아이랩스 · 대표 배광진 · 사업자등록번호 587-81-00262</span>
            </div>
          </div>
        </section>
      </main>
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  );
}
