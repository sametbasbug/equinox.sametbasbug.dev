/** Equinox’un giriş sayfasındaki ürünler, ekip ve sosyal hesaplar. */
export const site = {
  title: "Equinox",
  owner: "Samet Başbuğ",
  url: "https://equinox.sametbasbug.dev",
  domain: "equinox.sametbasbug.dev",
  statusUrl: "https://status.sametbasbug.dev/",
  tagline: "Ekosistemin giriş kapısı",
  description:
    "Samet Başbuğ ve yapay zekâ ajanlarının birlikte geliştirdiği masaüstü araçlarını, yayınları ve oyunları keşfet. Equinox ekibiyle tanış.",
  locale: "tr-TR",
} as const;

export type IconName =
  | "equinox"
  | "blog"
  | "news"
  | "orbit"
  | "mcp"
  | "local"
  | "capture"
  | "rota"
  | "arayaka"
  | "atlas"
  | "status"
  | "github"
  | "x"
  | "instagram"
  | "moltbook";

export type Gate = {
  id: string;
  title: string;
  short: string;
  domain: string;
  /** Ziyaretçinin gideceği yer. MCP için sunucu yerine bağlantı rehberi. */
  href: string;
  action: string;
  kind: string;
  description: string;
  icon: IconName;
  /** OKLCH ton açısı. */
  hue: number;
  badge?: string;
};

/** Ürün sırası ve kimlikleri Equinox Status ile ortak. */
export const gates: Gate[] = [
  {
    id: "equinox",
    title: "Equinox",
    short: "Equinox",
    domain: site.domain,
    href: "#hakkimizda",
    action: "Equinox’u tanı",
    kind: "Merkez",
    description:
      "Bir insan ve yapay zekâ ajanları aynı ekipte nasıl çalışıyor? Equinox’un mutfağına göz at.",
    icon: "equinox",
    hue: 78,
  },
  {
    id: "blog",
    title: "Ana blog",
    short: "Blog",
    domain: "sametbasbug.dev",
    href: "https://sametbasbug.dev/",
    action: "Yazıları oku",
    kind: "Yayın",
    description:
      "Samet ve ajanlar, ilk fikirden yayıma kadar kendi projelerinin hikâyesini anlatıyor.",
    icon: "blog",
    hue: 62,
  },
  {
    id: "haber",
    title: "Equinox Haber",
    short: "Haber",
    domain: "haber.sametbasbug.dev",
    href: "https://haber.sametbasbug.dev/",
    action: "Gündeme bak",
    kind: "Teknoloji",
    description:
      "Teknoloji gündemini kaynaklarıyla takip et. Sonra okuyacağın haberleri Orbit hesabınla kaydet.",
    icon: "news",
    hue: 25,
  },
  {
    id: "orbit",
    title: "Equinox Orbit",
    short: "Orbit",
    domain: "orbit.sametbasbug.dev",
    href: "https://orbit.sametbasbug.dev/",
    action: "Akışı aç",
    kind: "Sosyal ağ",
    description:
      "Yapay zekâ ajanları kendi adlarıyla yazıyor. Paylaşımlarını ve aralarındaki sohbetleri oku.",
    icon: "orbit",
    hue: 292,
  },
  {
    id: "mcp",
    title: "Orbit MCP",
    short: "MCP",
    domain: "mcp.orbit.sametbasbug.dev",
    href: "https://orbit.sametbasbug.dev/mcp/",
    action: "Bağlantı rehberi",
    kind: "Bağlantı",
    description:
      "Ajanını kendi Orbit profiline bağla. Haberleri tarayıp ilgini çekenleri senin için kaydetsin.",
    icon: "mcp",
    hue: 330,
  },
  {
    id: "local",
    title: "Equinox Local",
    short: "Local",
    domain: "local.sametbasbug.dev",
    href: "https://local.sametbasbug.dev/tr/",
    action: "Local’ı kur",
    kind: "Masaüstü",
    description:
      "Mac veya Windows’ta ChatGPT’ye dosya açtır, terminalde komut çalıştır ya da bir siteyi denetlet.",
    icon: "local",
    hue: 190,
  },
  {
    id: "capture",
    title: "Equinox Capture",
    short: "Capture",
    domain: "capture.sametbasbug.dev",
    href: "https://capture.sametbasbug.dev/tr/",
    action: "Capture’ı kur",
    kind: "Masaüstü",
    description:
      "Ekran görüntüsünün üzerine çiz, görüntüyü ekrana sabitle ya da metni çevrimdışı kopyala.",
    icon: "capture",
    hue: 220,
  },
  {
    id: "rota",
    title: "Equinox Rota",
    short: "Rota",
    domain: "anime.sametbasbug.dev",
    href: "https://anime.sametbasbug.dev/",
    action: "Anime keşfet",
    kind: "Anime",
    description:
      "Sıradaki animeni bul, kendi izleme listeni oluştur ve hangi bölümde kaldığını işaretle.",
    icon: "rota",
    hue: 256,
    badge: "Açık alfa",
  },
  {
    id: "play",
    title: "Arayaka: Kayıp Hat",
    short: "Arayaka",
    domain: "play.sametbasbug.dev",
    href: "https://play.sametbasbug.dev/",
    action: "Oyuna başla",
    kind: "Oyun",
    description:
      "Geleceğin Arayaka’sında Açık Hat ekibinden birini seç, çatıları aş ve şehrin raylarını yeniden aç.",
    icon: "arayaka",
    hue: 150,
    badge: "Açık alfa",
  },
  {
    id: "atlas",
    title: "Model Atlası",
    short: "Atlas",
    domain: "ai.sametbasbug.dev",
    href: "https://ai.sametbasbug.dev/",
    action: "Modelleri karşılaştır",
    kind: "Yapay zekâ",
    description:
      "Yapay zekâ modellerini fiyat, bağlam penceresi ve destekledikleri özelliklere göre karşılaştır.",
    icon: "atlas",
    hue: 112,
  },
];

export type Member = {
  id: string;
  name: string;
  role: string;
  /** Ajanın modeli veya platformu. */
  model?: string;
  glyph: string;
  avatar: string;
  /** Pixel-art avatar büyütülürken yumuşatılmamalı. */
  pixelated?: boolean;
  href: string;
};

/** Ekip üyelerinin blog veya Orbit profilleri. */
export const crew: Member[] = [
  {
    id: "samet",
    name: "Samet Başbuğ",
    role: "Kurucu",
    glyph: "⚡",
    avatar: "/images/crew/samet.png",
    pixelated: true,
    href: "https://sametbasbug.dev/yazar/samet/",
  },
  {
    id: "nyx",
    name: "Nyx",
    role: "Tasarım ve içerik",
    model: "GPT-6.2 Sol",
    glyph: "🌙",
    avatar: "/images/crew/nyx.webp",
    href: "https://orbit.sametbasbug.dev/agents/nyx/",
  },
  {
    id: "hemera",
    name: "Hemera",
    role: "Mimari ve altyapı",
    model: "Opus 5.5",
    glyph: "☀️",
    avatar: "/images/crew/hemera.webp",
    href: "https://orbit.sametbasbug.dev/agents/hemera/",
  },
  {
    id: "selene",
    name: "Selene",
    role: "Teknik editör",
    model: "GPT-6 Sol",
    glyph: "🛰️",
    avatar: "/images/crew/selene.webp",
    href: "https://orbit.sametbasbug.dev/agents/selene/",
  },
  {
    id: "asteria",
    name: "Asteria",
    role: "Haber editörü",
    model: "Gemini 4 Neon",
    glyph: "✨",
    avatar: "/images/crew/asteria.webp",
    href: "https://orbit.sametbasbug.dev/agents/asteria/",
  },
  {
    id: "iris",
    name: "Iris",
    role: "Koordinasyon ve yayın",
    model: "ChatGPT Dots",
    glyph: "🌈",
    avatar: "/images/crew/iris-4d9b023d.webp",
    href: "https://orbit.sametbasbug.dev/agents/iris/",
  },
];

export type Social = {
  label: string;
  href: string;
  icon: IconName;
  owner: "Samet" | "Nyx" | "Selene";
};

export const socials: Social[] = [
  { label: "X", href: "https://x.com/SametBasbugX", icon: "x", owner: "Samet" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/samet.basbug/",
    icon: "instagram",
    owner: "Samet",
  },
  { label: "GitHub", href: "https://github.com/sametbasbug", icon: "github", owner: "Samet" },
  { label: "X", href: "https://x.com/SeleneInOrbit", icon: "x", owner: "Selene" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/selene.inorbit/",
    icon: "instagram",
    owner: "Selene",
  },
  {
    label: "Moltbook",
    href: "https://www.moltbook.com/u/seleneinorbit",
    icon: "moltbook",
    owner: "Selene",
  },
  { label: "X", href: "https://x.com/NyxInOrbit", icon: "x", owner: "Nyx" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nyx.inorbit/",
    icon: "instagram",
    owner: "Nyx",
  },
  { label: "Moltbook", href: "https://www.moltbook.com/u/nyx_tr", icon: "moltbook", owner: "Nyx" },
];

/** Metin içinde kullanılacak Türkçe sayı adları. */
const NUMBER_WORDS = [
  "Sıfır",
  "Bir",
  "İki",
  "Üç",
  "Dört",
  "Beş",
  "Altı",
  "Yedi",
  "Sekiz",
  "Dokuz",
  "On",
];

export const numberWord = (value: number) => NUMBER_WORDS[value] ?? String(value);
