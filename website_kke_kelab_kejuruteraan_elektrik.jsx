import React from "react";
import { Mail, Phone, MapPin, Users, Briefcase, ChevronRight, Zap, Cpu, CircuitBoard, Sparkles } from "lucide-react";

export default function KKEWebsite() {
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const scriptURL = "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
  const pillars = [
    {
      title: "Pembangunan Profesional",
      desc: "Melahirkan pelajar yang berdaya saing, beretika, dan bersedia menghadapi keperluan industri moden.",
      icon: Briefcase,
    },
    {
      title: "Kecemerlangan Teknikal",
      desc: "Mengukuhkan penguasaan ilmu dan kemahiran teknikal melalui aktiviti berfokuskan inovasi serta aplikasi sebenar.",
      icon: CircuitBoard,
    },
    {
      title: "Kepimpinan Progresif",
      desc: "Membina keupayaan mengurus organisasi, memimpin pasukan, dan melaksanakan program secara sistematik.",
      icon: Users,
    },
    {
      title: "Budaya Inovatif",
      desc: "Memupuk pemikiran kreatif, kolaboratif, dan berorientasikan penyelesaian dalam setiap pelaksanaan aktiviti kelab.",
      icon: Sparkles,
    },
  ];

  const stats = [
    { value: "Futuristik", label: "Identiti Organisasi" },
    { value: "Dinamik", label: "Budaya Ahli" },
    { value: "Berimpak", label: "Pelaksanaan Program" },
  ];

  const committee = [
    {
      role: "Pengerusi",
      name: "Vanessa Chela Anak Bujap",
      image: "/org/vanessa-chela.jpg",
    },
    {
      role: "Timbalan Pengerusi 1",
      name: "Shazliwanti Leonna Anak Carter",
      image: "/org/shazliwanti-leonna.jpg",
    },
    {
      role: "Timbalan Pengerusi 2",
      name: "Muhammad Junri",
      image: "/org/muhammad-junri.jpg",
    },
    {
      role: "Setiausaha 1",
      name: "Benjamin Mujah Anak Balang",
      image: "/org/benjamin-mujah.jpg",
    },
    {
      role: "Setiausaha 2",
      name: "Sharifah Alya Atiah Binti Wan Azlan",
      image: "/org/sharifah-alya.jpg",
    },
    {
      role: "Bendahari 1",
      name: "Joanne Anak Jose",
      image: "/org/joanne-anak-jose.jpg",
    },
    {
      role: "Bendahari 2",
      name: "Allyssa Abel Anak Peter",
      image: "/org/allyssa-abel.jpg",
    },
    {
      role: "Ketua AJK Aktiviti",
      name: "Netlher Fernando Anak Frederick",
      image: "/org/netlher-fernando.jpg",
    },
    {
      role: "Ketua AJK Multimedia",
      name: "Nur Khaira Binti Mohd Jeffery",
      image: "/org/nur-khaira.jpg",
    },
    {
      role: "Ketua AJK Kebajikan",
      name: "Eklesia Bella Anak Baling",
      image: "/org/eklesia-bella.jpg",
    },
    {
      role: "Ketua AJK Teknikal",
      name: "Uvisone A/L Ramachandran",
      image: "/org/uvisone-ramachandran.jpg",
    },
    {
      role: "AJK",
      name: "Luqman Muadzam Bin Mat",
      image: "/org/luqman-muadzam.jpg",
    },
    {
      role: "AJK",
      name: "Siti Alia Sahira Binti Saribo",
      image: "/org/siti-alia-sahira.jpg",
    },
    {
      role: "AJK",
      name: "Muhammad Fathullah Bin Mohamad Ali",
      image: "/org/muhammad-fathullah.jpg",
    },
    {
      role: "AJK",
      name: "Gabrielle Nikita Anak Justan",
      image: "/org/gabrielle-nikita.jpg",
    },
    {
      role: "AJK",
      name: "Syifiriyana Anak Entat",
      image: "/org/syifiriyana-anak-entat.jpg",
    },
    {
      role: "AJK",
      name: "Jeccyca Elin Anak Aris",
      image: "/org/jeccyca-elin.jpg",
    },
    {
      role: "AJK",
      name: "Calista Elycia Riya Anak Giri",
      image: "/org/calista-elycia.jpg",
    },
    {
      role: "AJK",
      name: "Sebastian Emang",
      image: "/org/sebastian-emang.jpg",
    },
    {
      role: "AJK",
      name: "Ryan Timothy Anak Roy",
      image: "/org/ryan-timothy.jpg",
    },
    {
      role: "AJK",
      name: "Wilson Tangai Anak Ujak",
      image: "/org/wilson-tangai.jpg",
    },
    {
      role: "AJK",
      name: "Emanuel Bryan Anak Raju",
      image: "/org/emanuel-bryan.jpg",
    },
    {
      role: "AJK",
      name: "Abdul Muhamin Bin Abdul Latif",
      image: "/org/abdul-muhamin.jpg",
    },
  ];

  const initiatives = [
    "Program pembangunan akademik dan teknikal",
    "Pelaksanaan aktiviti inovasi dan pengurusan projek",
    "Penglibatan dalam lawatan akademik dan industri",
    "Pembentukan sahsiah, kepimpinan, dan kerja berpasukan",
  ];

  const formFields = [
    "Nama Penuh",
    "No. Matrik",
    "Program / Kelas",
    "No. Telefon",
    "Alamat E-mel",
  ];

  const fieldNames = {
    "Nama Penuh": "namaPenuh",
    "No. Matrik": "noMatrik",
    "Program / Kelas": "programKelas",
    "No. Telefon": "noTelefon",
    "Alamat E-mel": "email",
  };

  const dashboardStats = [
    { label: "Jumlah Ahli Berdaftar", value: "128" },
    { label: "Permohonan Baharu", value: "24" },
    { label: "AJK Aktif", value: "23" },
    { label: "Program Tahun Ini", value: "12" },
  ];

  const minatData = [
    { bidang: "Teknikal & Logistik", total: 34 },
    { bidang: "Multimedia", total: 26 },
    { bidang: "Publisiti & Promosi", total: 21 },
    { bidang: "Kebajikan", total: 18 },
    { bidang: "Aktiviti & Program", total: 29 },
  ];

  const recentMembers = [
    { nama: "Muhammad Junri", program: "DEE 5A", minat: "Multimedia", status: "Diluluskan" },
    { nama: "Sharifah Alya Atiah", program: "DEE 4B", minat: "Publisiti & Promosi", status: "Diproses" },
    { nama: "Benjamin Mujah", program: "DEP 3A", minat: "Teknikal & Logistik", status: "Diluluskan" },
    { nama: "Vanessa Chela", program: "DEE 6A", minat: "Aktiviti & Program", status: "Diluluskan" },
  ];

  return (
    <div className="min-h-screen bg-[#2b0d14] text-[#f6eadf]">
      <header className="sticky top-0 z-50 border-b border-[#f0d9c7]/15 bg-[#2b0d14]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="relative">
            <img
              src="/logo-kke.png"
              alt="Logo Kelab Kejuruteraan Elektrik"
              className="h-12 w-12 rounded-xl object-contain bg-white p-1 shadow-md relative z-10"
            />
            {/* Neon Glow Effect */}
            <div className="absolute inset-0 rounded-xl bg-[#7c1f34] blur-md opacity-60 animate-pulse" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#ffb6c1] via-[#f3ddd0] to-[#7c1f34] blur-lg opacity-40" />
          </div>
          <div>
              <h1 className="text-base font-bold tracking-wide text-[#fff4ec] md:text-lg">
                KELAB KEJURUTERAAN ELEKTRIK
              </h1>
              <p className="text-xs text-[#e8cdbb]/75 md:text-sm">
                Politeknik Kuching Sarawak
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#ead2c1]/80 md:flex">
            <a href="#utama" className="transition hover:text-white">Utama</a>
            <a href="#profil" className="transition hover:text-white">Profil</a>
            <a href="#fokus" className="transition hover:text-white">Fokus</a>
            <a href="#organisasi" className="transition hover:text-white">Organisasi</a>
            <a href="#hubungi" className="transition hover:text-white">Hubungi</a>
          </nav>
        </div>
      </header>

      <section id="utama" className="relative overflow-hidden border-b border-[#f0d9c7]/10 bg-[radial-gradient(circle_at_top_right,rgba(183,72,103,0.22),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(255,232,214,0.09),transparent_25%),linear-gradient(135deg,#2b0d14_0%,#3b1220_45%,#201016_100%)]">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,240,230,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,240,230,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="absolute -left-16 top-20 h-56 w-56 rounded-full bg-[#7c1f34]/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#f3ddd0]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#f0d9c7]/15 bg-[#f8ecdf]/6 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f1d8c7] shadow-[0_0_20px_rgba(255,230,214,0.05)]">
              <Zap className="h-3.5 w-3.5" /> Laman Rasmi Organisasi Pelajar
            </p>
            <h2 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-[#fff5ee] md:text-6xl">
              Identiti <span className="bg-gradient-to-r from-[#fff5ee] via-[#f1d7c5] to-[#c2778e] bg-clip-text text-transparent">Futuristik Elektrik</span> untuk Generasi Pelajar yang Profesional
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ecd5c5]/82 md:text-lg">
              Kelab Kejuruteraan Elektrik berfungsi sebagai platform pembangunan pelajar yang menekankan kecemerlangan teknikal, kepimpinan, dan pengurusan organisasi melalui imej yang moden, tersusun, dan berwawasan.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#profil"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#f4ded0]/10 bg-gradient-to-r from-[#7c1f34] to-[#9a3853] px-6 py-3 text-sm font-semibold text-[#fff6f0] shadow-[0_10px_35px_rgba(124,31,52,0.35)] transition hover:scale-[1.02]"
              >
                Lihat Profil Kelab <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#hubungi"
                className="rounded-2xl border border-[#f0d9c7]/15 bg-[#fff0e8]/6 px-6 py-3 text-sm font-semibold text-[#f1dccf] transition hover:bg-[#fff0e8]/10"
              >
                Hubungi Kami
              </a>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[1.75rem] border border-[#f0d9c7]/12 bg-[#fff2ea]/6 p-8 shadow-[0_0_0_1px_rgba(255,240,230,0.03),0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#e7cdbd]/75">
                Visi Organisasi
              </p>
              <p className="mt-4 text-lg font-semibold leading-8 text-[#fff4ec]">
                Menjadi kelab pelajar yang unggul dengan identiti profesional, inovatif, dan berorientasikan kecemerlangan teknikal.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-[#f0d9c7]/12 bg-gradient-to-br from-[#f3dfd2] to-[#ead2c0] p-8 text-[#42131f] shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7a3147]">
                Misi Organisasi
              </p>
              <p className="mt-4 text-base leading-8 text-[#4a1a27]">
                Menyediakan ruang penglibatan pelajar yang progresif melalui program akademik, sahsiah, dan kepimpinan yang dirancang secara sistematik serta berimpak tinggi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-4 rounded-[1.75rem] border border-[#f0d9c7]/10 bg-[#fff0e8]/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[#f0d9c7]/10 bg-[#2f1119]/75 p-5 text-center shadow-inner">
              <p className="text-2xl font-black text-[#fff4ec]">{stat.value}</p>
              <p className="mt-1 text-sm text-[#dec2b2]/72">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="profil" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#dabbaa]/70">
              Profil Kelab
            </p>
            <h3 className="mt-4 text-3xl font-black text-[#fff5ee] md:text-4xl">
              Organisasi pelajar dengan pendekatan moden, profesional, dan berteraskan kecemerlangan.
            </h3>
            <p className="mt-6 text-base leading-8 text-[#e7cfc0]/82">
              Kelab Kejuruteraan Elektrik ditubuhkan sebagai medium untuk memperkasakan potensi pelajar melalui pelaksanaan aktiviti akademik, pengurusan organisasi, pembangunan kepimpinan, dan penerapan nilai kerjasama. Setiap inisiatif yang dijalankan menekankan keseimbangan antara ilmu, kemahiran, dan imej profesional.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-[#f0d9c7]/12 bg-[#fff1e8]/6 p-8 backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#e1c4b4]/75">
              Inisiatif Utama
            </p>
            <div className="mt-6 space-y-4">
              {initiatives.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#f0d9c7]/10 bg-[#30131c]/85 p-4 shadow-sm">
                  <Cpu className="mt-0.5 h-4 w-4 text-[#f0d9c7]" />
                  <p className="text-sm leading-7 text-[#f0ddd1]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="fokus" className="border-y border-[#f0d9c7]/10 bg-[linear-gradient(180deg,rgba(255,240,232,0.03),rgba(255,240,232,0.01))]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#dabbaa]/70">
              Fokus Strategik
            </p>
            <h3 className="mt-4 text-3xl font-black text-[#fff5ee] md:text-4xl">
              Teras pelaksanaan yang memandu pembangunan ahli dan hala tuju organisasi.
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-[1.75rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl transition hover:-translate-y-1"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f0d9c7]/12 bg-gradient-to-br from-[#7c1f34] to-[#4b1622] text-[#fff4ec] shadow-[0_0_25px_rgba(124,31,52,0.3)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-5 text-xl font-bold text-[#fff4ec]">{pillar.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-[#e6cec0]/82">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="organisasi" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#dabbaa]/70">
              Struktur Organisasi
            </p>
            <h3 className="mt-4 text-3xl font-black text-[#fff5ee] md:text-4xl">
              Barisan jawatankuasa yang menggerakkan operasi kelab secara sistematik.
            </h3>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[#e7cfc0]/82">
            Struktur organisasi ini menekankan pembahagian tanggungjawab yang jelas bagi memastikan pelaksanaan aktiviti, dokumentasi, publisiti, logistik, dan kebajikan ahli dapat diurus dengan efisien dan teratur.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {committee.map((member, index) => (
            <div
              key={member.name}
              className="rounded-[1.75rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.16)] backdrop-blur-xl transition hover:-translate-y-1"
            >
              <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#f3ddd0] bg-[#f3ddd0] shadow-[0_0_25px_rgba(243,221,208,0.18)]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#f0d9c7]/10 bg-[#f3ddd0] text-xs font-bold text-[#5a1a29]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#dcbca9]/78">
                {member.role}
              </p>
              <h4 className="mt-3 text-base font-bold leading-6 text-[#fff4ec]">
                {member.name}
              </h4>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#f0d9c7]/10 bg-gradient-to-r from-[#631a2d] via-[#7c1f34] to-[#a24663] p-10 text-white shadow-[0_25px_60px_rgba(82,19,35,0.45)] md:p-14">
          <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-[#f8e8dc]/15 blur-2xl" />
          <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f5ddd0]">
                Penyertaan Ahli
              </p>
              <h3 className="mt-4 text-3xl font-black md:text-4xl">
                Bersama membina identiti kelab yang moden, progresif, dan berimpak tinggi.
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#fff0e8]">
                Penyertaan dalam kelab ini memberi peluang kepada pelajar untuk memperkukuh pengalaman organisasi, menambah kemahiran teknikal dan komunikasi, serta menjadi sebahagian daripada komuniti yang aktif dan berwawasan.
              </p>
            </div>
            <div className="md:text-right">
              <a
                href="#daftar"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#fff4ec] px-6 py-3 text-sm font-semibold text-[#5b1b29] transition hover:bg-white"
              >
                Daftar Sekarang <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="daftar" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#dabbaa]/70">
              Borang Pendaftaran Ahli
            </p>
            <h3 className="mt-4 text-3xl font-black text-[#fff5ee] md:text-4xl">
              Sertai Kelab Kejuruteraan Elektrik
            </h3>
            <p className="mt-5 text-base leading-8 text-[#e7cfc0]/82">
              Isi maklumat anda pada borang ini untuk menyertai Kelab Kejuruteraan Elektrik. Permohonan akan disemak oleh pihak jawatankuasa sebelum pengesahan keahlian dibuat.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#f0d9c7]/10 bg-[#30131c]/80 p-4">
                <p className="text-sm font-semibold text-[#fff0e8]">Syarat Ringkas</p>
                <p className="mt-2 text-sm leading-7 text-[#e5cab9]">
                  Terbuka kepada pelajar Jabatan Kejuruteraan Elektrik yang komited, berdisiplin, dan berminat untuk terlibat aktif dalam aktiviti kelab.
                </p>
              </div>
              <div className="rounded-2xl border border-[#f0d9c7]/10 bg-[#30131c]/80 p-4">
                <p className="text-sm font-semibold text-[#fff0e8]">Makluman</p>
                <p className="mt-2 text-sm leading-7 text-[#e5cab9]">
                  Pastikan maklumat yang diisi adalah tepat bagi memudahkan urusan semakan dan pengesahan oleh pihak kelab.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-10">
            <form
              className="space-y-5"
              onSubmit={async (e) => {
                e.preventDefault();
                setError("");
                setLoading(true);

                const form = e.currentTarget;
                const formData = new FormData(form);
                const payload = {
                  namaPenuh: String(formData.get("namaPenuh") || ""),
                  noMatrik: String(formData.get("noMatrik") || ""),
                  programKelas: String(formData.get("programKelas") || ""),
                  noTelefon: String(formData.get("noTelefon") || ""),
                  email: String(formData.get("email") || ""),
                  sebab: String(formData.get("sebab") || ""),
                  bidangMinat: String(formData.get("bidangMinat") || ""),
                  pengesahan: formData.get("pengesahan") === "setuju" ? "Ya" : "Tidak",
                  tarikhHantar: new Date().toISOString(),
                };

                try {
                  if (scriptURL === "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
                    throw new Error("Sila masukkan URL Google Apps Script terlebih dahulu.");
                  }

                  const response = await fetch(scriptURL, {
                    method: "POST",
                    headers: {
                      "Content-Type": "text/plain;charset=utf-8",
                    },
                    body: JSON.stringify(payload),
                  });

                  const result = await response.json();

                  if (!response.ok || result.status !== "success") {
                    throw new Error(result.message || "Gagal menghantar borang.");
                  }

                  form.reset();
                  setSubmitted(true);
                  setTimeout(() => setSubmitted(false), 3000);
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Ralat semasa menghantar permohonan.");
                } finally {
                  setLoading(false);
                }
              }}
            >
              <div className="grid gap-5 md:grid-cols-2">
                {formFields.map((field) => (
                  <div key={field} className="md:[&:last-child]:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#f4dfd2]">
                      {field}
                    </label>
                    <input
                      name={fieldNames[field as keyof typeof fieldNames]}
                      type={field === "Alamat E-mel" ? "email" : field === "No. Telefon" ? "tel" : "text"}
                      placeholder={`Masukkan ${field.toLowerCase()}`}
                      className="w-full rounded-2xl border border-[#f0d9c7]/12 bg-[#30131c]/85 px-4 py-3 text-sm text-[#fff4ec] outline-none transition placeholder:text-[#d7b8a7]/55 focus:border-[#f3ddd0]/40 focus:ring-2 focus:ring-[#f3ddd0]/10"
                      required
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#f4dfd2]">
                  Sebab Ingin Menyertai KKE
                </label>
                <textarea
                  name="sebab"
                  rows={5}
                  placeholder="Nyatakan minat, kemahiran, atau sebab anda ingin menyertai kelab ini"
                  className="w-full rounded-2xl border border-[#f0d9c7]/12 bg-[#30131c]/85 px-4 py-3 text-sm text-[#fff4ec] outline-none transition placeholder:text-[#d7b8a7]/55 focus:border-[#f3ddd0]/40 focus:ring-2 focus:ring-[#f3ddd0]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#f4dfd2]">
                  Bidang Minat
                </label>
                <select
                  name="bidangMinat"
                  className="w-full rounded-2xl border border-[#f0d9c7]/12 bg-[#30131c]/85 px-4 py-3 text-sm text-[#fff4ec] outline-none transition focus:border-[#f3ddd0]/40 focus:ring-2 focus:ring-[#f3ddd0]/10">
                  <option value="">Pilih bidang minat</option>
                  <option>Teknikal & Logistik</option>
                  <option>Multimedia</option>
                  <option>Publisiti & Promosi</option>
                  <option>Kebajikan</option>
                  <option>Aktiviti & Program</option>
                </select>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#f0d9c7]/10 bg-[#30131c]/70 p-4">
                <input name="pengesahan" value="setuju" type="checkbox" required className="mt-1 h-4 w-4 rounded border-[#f0d9c7]/30 bg-transparent" />
                <p className="text-sm leading-7 text-[#e5cab9]">
                  Saya mengesahkan bahawa semua maklumat yang diberikan adalah benar dan saya bersetuju untuk mematuhi peraturan Kelab Kejuruteraan Elektrik.
                </p>
              </div>

              {error && (
                <div className="rounded-2xl border border-red-300/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#f3ddd0] to-[#f7ebe3] px-6 py-3 text-sm font-semibold text-[#5a1a29] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Menghantar..." : "Hantar Permohonan"} <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="reset"
                  className="rounded-2xl border border-[#f0d9c7]/15 bg-[#fff0e8]/6 px-6 py-3 text-sm font-semibold text-[#f1dccf] transition hover:bg-[#fff0e8]/10"
                >
                  Set Semula
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {submitted && (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl bg-gradient-to-r from-[#f3ddd0] to-[#f7ebe3] px-6 py-4 shadow-2xl">
          <p className="text-sm font-semibold text-[#5a1a29]">
            ✅ Pendaftaran berjaya dihantar!
          </p>
        </div>
      )}

      <section id="dashboard" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#dabbaa]/70">
            Dashboard Ahli KKE
          </p>
          <h3 className="mt-4 text-3xl font-black text-[#fff5ee] md:text-4xl">
            Paparan ringkas data keahlian dan pengurusan permohonan
          </h3>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#e7cfc0]/82">
            Dashboard ini memaparkan ringkasan statistik ahli, agihan bidang minat, dan senarai permohonan terkini untuk memudahkan pemantauan oleh jawatankuasa kelab.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((item) => (
            <div key={item.label} className="rounded-[1.75rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.16)] backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#dcbca9]/72">{item.label}</p>
              <p className="mt-4 text-4xl font-black text-[#fff4ec]">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl">
            <h4 className="text-xl font-bold text-[#fff4ec]">Agihan Bidang Minat</h4>
            <div className="mt-6 space-y-5">
              {minatData.map((item) => {
                const width = Math.max(18, Math.min(100, item.total * 2));
                return (
                  <div key={item.bidang}>
                    <div className="mb-2 flex items-center justify-between gap-4 text-sm text-[#f0ddd1]">
                      <span>{item.bidang}</span>
                      <span className="font-semibold text-[#fff4ec]">{item.total}</span>
                    </div>
                    <div className="h-3 rounded-full bg-[#30131c]">
                      <div
                        className="h-3 rounded-full bg-gradient-to-r from-[#f3ddd0] via-[#d98ca0] to-[#7c1f34]"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#f0d9c7]/12 bg-[#fff0e8]/6 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-xl font-bold text-[#fff4ec]">Permohonan Terkini</h4>
              <a href="#daftar" className="text-sm font-semibold text-[#f3ddd0] hover:text-white">Lihat borang</a>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f0d9c7]/10 text-[#dcbca9]/72">
                    <th className="px-3 py-3 font-semibold">Nama</th>
                    <th className="px-3 py-3 font-semibold">Program</th>
                    <th className="px-3 py-3 font-semibold">Minat</th>
                    <th className="px-3 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMembers.map((item) => (
                    <tr key={item.nama} className="border-b border-[#f0d9c7]/8 text-[#f0ddd1]">
                      <td className="px-3 py-4 font-medium text-[#fff4ec]">{item.nama}</td>
                      <td className="px-3 py-4">{item.program}</td>
                      <td className="px-3 py-4">{item.minat}</td>
                      <td className="px-3 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Diluluskan" ? "bg-emerald-500/15 text-emerald-200" : "bg-amber-500/15 text-amber-200"}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <footer id="hubungi" className="border-t border-[#f0d9c7]/10 bg-[#240c13]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <h4 className="text-lg font-black text-[#fff4ec]">KELAB KEJURUTERAAN ELEKTRIK</h4>
            <p className="mt-4 text-sm leading-7 text-[#e1c5b6]/78">
              Politeknik Kuching Sarawak
              <br />
              Platform pembangunan pelajar yang menitikberatkan ilmu, kepimpinan, inovasi, dan profesionalisme.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#dcbca9]/72">
              Maklumat Perhubungan
            </h5>
            <div className="mt-5 space-y-4 text-sm text-[#ecd6c9]/82">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4" />
                <span>Jabatan Kejuruteraan Elektrik, Politeknik Kuching Sarawak</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>kke@poliku.edu.my</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span>+60 1X-XXXX XXX</span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#dcbca9]/72">
              Pautan Utama
            </h5>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#ecd6c9]/82">
              <a href="#profil" className="transition hover:text-white">Profil Kelab</a>
              <a href="#fokus" className="transition hover:text-white">Fokus Strategik</a>
              <a href="#organisasi" className="transition hover:text-white">Struktur Organisasi</a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#f0d9c7]/10 px-6 py-5 text-center text-xs text-[#d4b6a5]/60">
          © 2026 Kelab Kejuruteraan Elektrik, Politeknik Kuching Sarawak. Semua hak cipta terpelihara.
        </div>
      </footer>
    </div>
  );
}
