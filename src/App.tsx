import { useEffect, useState } from "react";
import {
  Camera,
  ChevronDown,
  Menu,
  MessageCircle,
  Play,
  Search,
  Share2,
  UserRound,
  X,
} from "lucide-react";

type Game = {
  id: number;
  title: string;
  image: string;
};

type NewsItem = {
  id: number;
  category: string;
  date: string;
  title: string;
  image: string;
};

const games: Game[] = [
  {
    id: 1,
    title: "Grand Theft Auto V",
    image: "/images/game-gta5.jpg",
  },
  {
    id: 2,
    title: "Grand Theft Auto Online",
    image: "/images/game-gta-online.jpg",
  },
  {
    id: 3,
    title: "Red Dead Redemption II",
    image: "/images/game-rdr2.jpg",
  },
  {
    id: 4,
    title: "Red Dead Online",
    image: "/images/game-rdo.jpg",
  },
];

const newsItems: NewsItem[] = [
  {
    id: 1,
    category: "Rockstar Games",
    date: "5 de dezembro de 2023",
    title: "Grand Theft Auto VI - Veja o 1º trailer agora",
    image: "/images/news-main.jpg",
  },
  {
    id: 2,
    category: "Rockstar Games",
    date: "1 de dezembro de 2023",
    title: "1º Trailer. Terça-feira, 5 de dezembro, 9h ET.",
    image: "/images/news-secondary.jpg",
  },
  {
    id: 3,
    category: "GTA Online",
    date: "30 de novembro de 2023",
    title: "Nova atualização de GTA Online chegando em dezembro",
    image: "/images/news-third.jpg",
  },
];

const navigationItems = [
  {
    label: "Jogos",
    href: "#games",
  },
  {
    label: "Loja",
    href: "#games",
  },
  {
    label: "Ajuda",
    href: "#footer",
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="relative z-40 border-b border-white/5 bg-black">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-14">
          <a
            href="#top"
            aria-label="Rockstar Games home"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#ffb800] text-base font-black italic text-black"
          >
            R<span className="text-[8px]">★</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navigationItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-[#ffb800]"
              >
                {item.label}

                {index === 0 && <ChevronDown size={12} />}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#launcher"
              className="hidden rounded bg-[#ffb800] px-5 py-3 text-[11px] font-black text-black transition-colors hover:bg-yellow-300 sm:inline-flex"
            >
              Baixe o Launcher
            </a>

            <button
              type="button"
              aria-label="Search"
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
            >
              <Search size={16} />
            </button>

            <button
              type="button"
              aria-label="User profile"
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
            >
              <UserRound size={15} />
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((current) => !current)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={[
          "fixed inset-0 z-50 bg-black px-6 pt-24 transition-all duration-300 lg:hidden",
          menuOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible translate-x-full opacity-0",
        ].join(" ")}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
        >
          <X size={21} />
        </button>

        <nav className="mx-auto flex max-w-xl flex-col">
          {navigationItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-white/10 py-5 text-xl font-black"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#launcher"
            onClick={closeMenu}
            className="mt-8 flex items-center justify-center rounded bg-[#ffb800] px-5 py-4 text-sm font-black text-black"
          >
            Baixe o Launcher
          </a>
        </nav>
      </div>
    </>
  );
}

function GameCard({ game }: { game: Game }) {
  return (
    <article className="group">
      <div className="aspect-[3/4] overflow-hidden rounded-md">
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-2 text-xs font-bold text-white sm:hidden">
        {game.title}
      </h3>
    </article>
  );
}

function MainNewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="overflow-hidden rounded-md bg-[#050505]">
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="px-4 py-3">
        <h3 className="text-base font-medium leading-tight sm:text-lg">
          {item.title}
        </h3>

        <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[9px] text-neutral-500">
          <span>{item.category}</span>
          <span>{item.date}</span>
        </div>
      </div>
    </article>
  );
}

function SmallNewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="overflow-hidden rounded-md bg-[#050505]">
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-3">
        <h3 className="text-xs font-medium leading-tight">{item.title}</h3>

        <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[8px] text-neutral-500">
          <span>{item.category}</span>
          <span>{item.date}</span>
        </div>
      </div>
    </article>
  );
}

function LauncherSection() {
  return (
    <section
      id="launcher"
      className="px-5 pb-12 sm:px-10 sm:pb-16 lg:px-28 lg:pb-20"
    >
      <div className="overflow-hidden rounded-md bg-gradient-to-r from-[#ffb72c] via-[#ff7b42] to-[#e52e20]">
        <div className="grid lg:grid-cols-[0.8fr_1.4fr]">
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#ffb800] text-2xl font-black italic text-black">
                R★
              </div>

              <h2 className="text-3xl font-black leading-none text-black sm:text-4xl">
                Games
                <br />
                Launcher
              </h2>
            </div>

            <p className="mt-7 max-w-[240px] text-lg font-medium leading-snug text-black sm:text-xl">
              Todos os seus jogos em um só lugar.
            </p>

            <a
              href="https://socialclub.rockstargames.com/rockstar-games-launcher"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit items-center justify-center rounded bg-[#ffb800] px-8 py-3 text-sm font-black text-black shadow-md transition-transform duration-200 hover:-translate-y-1"
            >
              Download
            </a>
          </div>

          <div className="min-h-[240px] sm:min-h-[320px] lg:min-h-[360px]">
            <img
              src="/images/launcher-screen.jpg"
              alt="Rockstar Games Launcher interface"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/5 bg-black px-5 py-8 sm:px-10"
    >
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/20 text-xs font-black italic">
            R★
          </div>

          <div>
            <div className="flex flex-wrap gap-4 text-[9px] text-neutral-300">
              <a href="#top">CONTATO</a>
              <a href="#top">SOBRE</a>
              <a href="#top">SUPORTE</a>
              <a href="#top">EMPREGOS</a>
            </div>

            <div className="mt-2 flex flex-wrap gap-3 text-[7px] text-neutral-600">
              <span>POLÍTICA DE PRIVACIDADE</span>
              <span>TERMOS</span>
              <span>COOKIES</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="#top" aria-label="Messages">
            <MessageCircle size={14} />
          </a>

          <a href="#top" aria-label="Photos">
            <Camera size={14} />
          </a>

          <a href="#top" aria-label="Videos">
            <Play size={14} />
          </a>

          <a href="#top" aria-label="Share">
            <Share2 size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#202020] text-white">
      <div className="mx-auto min-h-screen w-full max-w-[1180px] bg-[#101010] shadow-2xl">
        <Header />

        <main>
          <section aria-label="Grand Theft Auto VI">
            <img
              src="/images/hero-redesign.jpg"
              alt="Grand Theft Auto VI"
              className="h-auto w-full object-cover"
            />
          </section>

          <section
            id="games"
            className="px-5 py-10 sm:px-10 sm:py-14 lg:px-28 lg:py-16"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-black sm:text-3xl">
                Jogos em Destaque
              </h2>

              <div className="flex flex-wrap gap-2">
                {["PC", "Console", "Dispositivos Portáteis"].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className="rounded-full bg-neutral-600 px-4 py-1 text-[9px] text-white transition-colors hover:bg-neutral-500"
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {games.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href="#games"
                className="inline-flex rounded bg-[#ffb800] px-7 py-3 text-xs font-medium text-black transition-colors hover:bg-yellow-300"
              >
                Ver todos os jogos
              </a>
            </div>
          </section>

          <section
            id="news"
            className="px-5 py-10 sm:px-10 sm:py-14 lg:px-28 lg:py-16"
          >
            <h2 className="text-2xl font-black sm:text-3xl">
              Últimas Notícias
            </h2>

            <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,2.65fr)_minmax(180px,0.8fr)]">
              <MainNewsCard item={newsItems[0]} />

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <SmallNewsCard item={newsItems[1]} />
                <SmallNewsCard item={newsItems[2]} />
              </div>
            </div>
          </section>

          <LauncherSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}