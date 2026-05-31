"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bitcoin,
  Check,
  ChevronDown,
  CircleDollarSign,
  LineChart,
  LockKeyhole,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users
} from "lucide-react";

const navItems = ["Beranda", "Fasilitas", "Testimoni", "Harga", "FAQ"];

const stats = [
  ["500+", "Member Aktif"],
  ["1000+", "Stockpick Dibagikan"],
  ["Diskusi", "Aktif Harian"],
  ["Update", "Market Rutin"]
];

const proofStats = [
  ["500+", "Member Aktif", "👥"],
  ["4.9/5", "Rating Member", "⭐⭐⭐⭐⭐"]
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Stockpick Saham Indonesia",
    description:
      "Rangkuman peluang saham Indonesia dengan konteks teknikal, katalis, dan risiko utama."
  },
  {
    icon: BarChart3,
    title: "Insight US Stocks",
    description:
      "Pembahasan emiten global, sentimen pasar Amerika, dan daftar pantauan yang mudah dipahami."
  },
  {
    icon: Bitcoin,
    title: "Update Crypto",
    description:
      "Informasi pergerakan aset kripto, area penting, dan tren pasar tanpa klaim keuntungan."
  },
  {
    icon: LineChart,
    title: "Market Outlook Mingguan",
    description:
      "Panduan arah pasar mingguan agar Anda punya gambaran sebelum mengambil keputusan."
  },
  {
    icon: MessageCircle,
    title: "Diskusi Telegram Eksklusif",
    description:
      "Ruang diskusi premium untuk bertukar pandangan bersama member dan tim riset YOLO."
  },
  {
    icon: ShieldCheck,
    title: "Edukasi Trading & Investing",
    description:
      "Materi ringkas tentang manajemen risiko, psikologi market, dan cara membaca peluang."
  }
];

const testimonials = [
  ["Andi", "Jakarta", "Pembahasannya rapi dan tidak berisik. Saya jadi lebih disiplin melihat risiko sebelum masuk posisi."],
  ["Rina", "Surabaya", "Update market hariannya membantu saya memilih mana yang perlu dipantau dan mana yang sebaiknya dilewati."],
  ["Budi", "Bandung", "Komunitasnya aktif, tapi tetap profesional. Cocok untuk saya yang butuh insight tanpa drama."],
  ["Sari", "Bekasi", "Saya suka cara tim menjelaskan alasan di balik setiap watchlist, bukan hanya memberi kode saham."],
  ["Dimas", "Tangerang", "US Stocks dan Crypto dibahas dengan bahasa yang mudah diikuti. Rasanya seperti punya meja riset kecil."],
  ["Maya", "Denpasar", "Formulanya jelas: insight, diskusi, dan pengingat risiko. Itu yang membuat saya bertahan sebagai member."]
];

const plans = [
  {
    name: "1 Bulan",
    price: "Rp149.000",
    features: ["Akses Telegram premium", "Stockpick dan insight harian", "Diskusi bersama komunitas", "Update market rutin"]
  },
  {
    name: "3 Bulan",
    price: "Rp399.000",
    popular: true,
    features: ["Semua fasilitas paket 1 bulan", "Prioritas tanya jawab", "Market outlook mingguan", "Akses edukasi premium"]
  },
  {
    name: "12 Bulan",
    price: "Rp1.299.000",
    features: ["Semua fasilitas paket 3 bulan", "Akses komunitas setahun", "Sesi evaluasi berkala", "Nilai terbaik untuk member serius"]
  }
];

const faqs = [
  ["Apakah cocok untuk pemula?", "Ya. Pembahasan dibuat ringkas dan bertahap agar pemula tetap bisa mengikuti konteks pasar dengan nyaman."],
  ["Apakah profit dijamin?", "Tidak. YOLO menyediakan insight dan edukasi, bukan jaminan keuntungan. Setiap keputusan investasi tetap menjadi tanggung jawab masing-masing member."],
  ["Bagaimana cara bergabung?", "Isi formulir pendaftaran, pilih paket membership, unggah bukti pembayaran, lalu tim kami akan membantu proses verifikasi."],
  ["Kapan akses Telegram diberikan?", "Akses diberikan setelah pembayaran terverifikasi. Tim kami akan mengirimkan tautan undangan melalui WhatsApp atau Telegram."],
  ["Bagaimana metode pembayarannya?", "Pembayaran dilakukan melalui transfer bank atau metode lain yang diinformasikan oleh tim pendaftaran."]
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function SectionTitle({
  title,
  subtitle
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <h2 className="text-3xl font-extrabold tracking-normal text-yolo-text md:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">{subtitle}</p>
      ) : null}
    </motion.div>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/yolo-logo.jpg"
        alt="Logo YOLO"
        width={compact ? 42 : 52}
        height={compact ? 42 : 52}
        className="h-11 w-11 rounded-md object-cover md:h-12 md:w-12"
        priority
      />
      <span
        className={`max-w-[170px] text-sm font-extrabold leading-tight text-yolo-primary md:text-base ${
          compact ? "hidden sm:block" : ""
        }`}
      >
        YOLO Investment Community
      </span>
    </div>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-yolo-border/80 bg-white/92 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5">
        <a href="#beranda" aria-label="Beranda YOLO">
          <Logo compact />
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-semibold text-slate-600 transition hover:text-yolo-primary"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#pendaftaran"
          className="blue-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:scale-[1.02]"
        >
          <Send className="h-4 w-4" />
          Gabung Sekarang
        </a>
      </nav>
    </header>
  );
}

function TelegramMockup() {
  const messages = [
    ["Stockpick", "Contoh watchlist: saham sektor perbankan masuk area pantau. Tunggu konfirmasi volume sebelum mengambil keputusan."],
    ["Market outlook", "IHSG berpotensi bergerak konsolidasi. Fokus pada saham dengan likuiditas baik dan risiko terukur."],
    ["Crypto update", "BTC masih bergerak di area penting. Hindari keputusan terburu-buru dan gunakan rencana risiko yang jelas."]
  ];
  const backgroundMessages = ["Watchlist IDX", "Outlook Mingguan", "Ringkasan Crypto"];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative mx-auto w-full max-w-[470px]"
    >
      <div className="absolute -left-6 top-16 h-28 w-28 rounded-full bg-blue-200/60 blur-3xl" />
      <div className="absolute -right-8 bottom-12 h-36 w-36 rounded-full bg-sky-200/70 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, rotate: 18, x: 36, y: 26 }}
        animate={{ opacity: 1, rotate: 12, x: 0, y: 0 }}
        transition={{ duration: 0.75, delay: 0.05 }}
        aria-hidden="true"
        className="glass-panel pointer-events-none absolute -right-3 top-10 z-0 w-[72%] rotate-12 rounded-[38px] p-3 opacity-70 blur-[0.2px] md:-right-8 md:top-12 md:w-[76%]"
      >
        <div className="rounded-[30px] border border-white/70 bg-slate-900 p-2">
          <div className="overflow-hidden rounded-[24px] bg-blue-50">
            <div className="flex items-center gap-2 bg-yolo-primary px-4 py-3 text-white">
              <div className="h-8 w-8 rounded-full bg-white/20" />
              <div>
                <div className="h-2.5 w-24 rounded-full bg-white/70" />
                <div className="mt-1.5 h-2 w-16 rounded-full bg-blue-100/70" />
              </div>
            </div>
            <div className="space-y-3 p-4">
              {backgroundMessages.map((message, index) => (
                <div
                  key={message}
                  className={`rounded-2xl bg-white p-3 shadow-sm ${
                    index === 1 ? "ml-8" : "mr-6"
                  }`}
                >
                  <div className="mb-2 h-2.5 w-20 rounded-full bg-blue-100" />
                  <div className="h-2 w-full rounded-full bg-slate-200" />
                  <div className="mt-2 h-2 w-2/3 rounded-full bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <div className="glass-panel relative z-10 rounded-[42px] p-4">
        <div className="rounded-[34px] border border-white/80 bg-slate-950 p-3 shadow-glow">
          <div className="overflow-hidden rounded-[28px] bg-[#eff6ff]">
            <div className="blue-gradient flex items-center gap-3 px-5 py-4 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/18">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold">YOLO Premium</p>
                <p className="text-xs text-blue-100">Diskusi aktif sekarang</p>
              </div>
            </div>
            <div className="space-y-4 p-5">
              {messages.map(([label, text], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 + index * 0.12 }}
                  className="rounded-2xl bg-white p-4 shadow-sm"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-yolo-primary">
                      {label}
                    </span>
                    <span className="text-xs font-medium text-slate-400">Hari ini</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-700">{text}</p>
                </motion.div>
              ))}
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm text-slate-400">
                <span className="h-2 w-2 rounded-full bg-yolo-secondary" />
                Insight baru sedang diketik...
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="beranda" className="hero-grid min-h-[90vh] px-5 pb-20 pt-28">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.65 }}
          className="pt-8"
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-yolo-primary shadow-sm">
            <Sparkles className="h-4 w-4" />
            Komunitas riset investasi premium
          </div>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-normal text-yolo-text md:text-7xl">
            Investasi & Trading Lebih Cerdas Bersama YOLO
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 md:text-xl">
            Komunitas premium Telegram yang membahas saham Indonesia, US Stocks,
            dan Crypto untuk membantu Anda mengambil keputusan investasi yang lebih
            terarah.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#pendaftaran"
              className="blue-gradient inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-base font-bold text-white shadow-xl shadow-blue-500/25 transition hover:scale-[1.02]"
            >
              <Send className="h-5 w-5" />
              Gabung Sekarang
            </a>
            <a
              href="#harga"
              className="inline-flex h-14 items-center justify-center rounded-full border border-yolo-border bg-white px-8 text-base font-bold text-yolo-text shadow-sm transition hover:border-yolo-primary hover:text-yolo-primary"
            >
              Lihat Paket
            </a>
          </div>
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map(([number, label]) => (
              <div key={`${number}-${label}`} className="rounded-2xl border border-yolo-border bg-white/78 p-4 shadow-sm">
                <p className="text-xl font-extrabold text-yolo-primary">{number}</p>
                <p className="mt-1 text-sm font-semibold leading-5 text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <TelegramMockup />
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-[1200px]">
        <SectionTitle title="Dipercaya oleh Investor dan Trader Indonesia" />
        <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
          {proofStats.map(([value, label, icon]) => (
            <motion.div
              key={label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-yolo-border bg-white p-7 text-center shadow-card"
            >
              <p className="mb-3 text-3xl leading-none">{icon}</p>
              <p className="text-4xl font-extrabold text-yolo-primary">{value}</p>
              <p className="mt-2 font-semibold text-slate-600">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="fasilitas" className="section-pad bg-yolo-soft">
      <div className="mx-auto max-w-[1200px]">
        <SectionTitle
          title="Apa yang Akan Anda Dapatkan?"
          subtitle="Seluruh insight dan diskusi yang Anda perlukan dalam satu komunitas premium."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.01 }}
                className="rounded-3xl border border-yolo-border bg-white p-7 shadow-card transition"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-yolo-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-extrabold text-yolo-text">{benefit.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimoni" className="section-pad bg-slate-100">
      <div className="mx-auto max-w-[1200px]">
        <SectionTitle title="Apa Kata Member YOLO?" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(([name, city, quote], index) => (
            <motion.div
              key={`${name}-${city}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded-3xl border border-white bg-white p-7 shadow-card"
            >
              <div className="mb-5 flex items-center gap-4">
                <div className="blue-gradient flex h-12 w-12 items-center justify-center rounded-full text-base font-extrabold text-white">
                  {name[0]}
                </div>
                <div>
                  <p className="font-extrabold text-yolo-text">{name}</p>
                  <p className="text-sm font-medium text-slate-500">{city}</p>
                </div>
              </div>
              <p className="leading-7 text-slate-600">“{quote}”</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="harga" className="section-pad bg-white">
      <div className="mx-auto max-w-[1200px]">
        <SectionTitle
          title="Pilih Paket Membership"
          subtitle="Mulai perjalanan investasi Anda bersama komunitas YOLO."
        />
        <div className="grid items-center gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              whileHover={{ y: -7 }}
              className={`relative rounded-3xl border p-8 shadow-card ${
                plan.popular
                  ? "blue-gradient scale-[1.03] border-transparent text-white lg:min-h-[520px]"
                  : "border-yolo-border bg-white text-yolo-text"
              }`}
            >
              {plan.popular ? (
                <div className="absolute right-6 top-6 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-yolo-primary">
                  PALING POPULER
                </div>
              ) : null}
              <p className={`text-lg font-extrabold ${plan.popular ? "text-blue-100" : "text-yolo-primary"}`}>
                {plan.name}
              </p>
              <p className="mt-5 text-4xl font-extrabold">{plan.price}</p>
              <div className="my-8 h-px bg-current opacity-15" />
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm font-semibold leading-6">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${plan.popular ? "text-white" : "text-yolo-primary"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#pendaftaran"
                className={`mt-9 inline-flex h-14 w-full items-center justify-center rounded-full text-sm font-extrabold transition hover:scale-[1.02] ${
                  plan.popular
                    ? "bg-white text-yolo-primary"
                    : "blue-gradient text-white shadow-lg shadow-blue-500/20"
                }`}
              >
                Gabung Sekarang
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section-pad bg-yolo-soft">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title="FAQ" />
        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-yolo-border bg-white p-6 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold text-yolo-text">
                {question}
                <ChevronDown className="h-5 w-5 shrink-0 text-yolo-primary transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Registration() {
  return (
    <section id="pendaftaran" className="blue-gradient section-pad">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="soft-ring mx-auto max-w-3xl rounded-[32px] bg-white p-6 md:p-10"
      >
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-yolo-text md:text-4xl">
            Tertarik Bergabung dengan YOLO?
          </h2>
          <p className="mt-4 leading-8 text-slate-600">
            Isi formulir berikut dan tim kami akan membantu proses pendaftaran Anda.
          </p>
        </div>
        <form className="grid gap-5">
          {["Nama Lengkap", "Email", "Nomor WhatsApp", "Username Telegram"].map((field) => (
            <label key={field} className="grid gap-2 text-sm font-bold text-yolo-text">
              {field}
              <input
                type={field === "Email" ? "email" : "text"}
                placeholder={field}
                className="h-14 rounded-2xl border border-yolo-border bg-yolo-soft px-4 font-medium outline-none transition focus:border-yolo-primary focus:bg-white"
              />
            </label>
          ))}
          <label className="grid gap-2 text-sm font-bold text-yolo-text">
            Pilih Paket Membership
            <select className="h-14 rounded-2xl border border-yolo-border bg-yolo-soft px-4 font-medium outline-none transition focus:border-yolo-primary focus:bg-white">
              <option>1 Bulan</option>
              <option>3 Bulan</option>
              <option>12 Bulan</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold text-yolo-text">
            Unggah Bukti Pembayaran
            <input
              type="file"
              className="rounded-2xl border border-dashed border-blue-200 bg-blue-50 px-4 py-4 text-sm font-semibold text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-yolo-primary file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
            />
          </label>
          <button
            type="submit"
            className="blue-gradient mt-2 inline-flex h-14 items-center justify-center gap-2 rounded-full text-base font-extrabold text-white shadow-xl shadow-blue-500/25 transition hover:scale-[1.01]"
          >
            <LockKeyhole className="h-5 w-5" />
            Daftar Sekarang
          </button>
        </form>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 py-12">
      <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <Logo />
          <p className="mt-5 max-w-md leading-7 text-slate-600">
            Komunitas premium untuk insight saham Indonesia, US Stocks, dan Crypto.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm font-bold text-slate-600">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-yolo-primary">
              {item}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1200px] border-t border-yolo-border pt-6 text-sm font-medium text-slate-500">
        © 2025 YOLO Investment Community
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <SocialProof />
      <Benefits />
      <Testimonials />
      <Pricing />
      <Faq />
      <Registration />
      <Footer />
    </main>
  );
}
