// ============================================================
// All portfolio content lives in this file (source: Ryan's CV).
// Nomor telepon sengaja TIDAK dipasang di situs publik.
// ============================================================

export const SITE = {
  name: "Ryan Nathanael",
  fullName: "Ryan Nathanael Budisetiawan",
  handle: "ryan",
  email: "ryan234nathanael@gmail.com",
  github: "https://github.com/GawainXOXO",
  linkedin: "https://www.linkedin.com/in/ryan-budisetiawan/",
  location: "Indonesia",
};

export type Lang = "id" | "en";
type L = Record<Lang, string>;

export const ROLE: L = {
  id: "IT Digital Intern · Lulusan Computer Science",
  en: "IT Digital Intern · Computer Science Graduate",
};

export const ABOUT: L[] = [
  {
    id: "Aku lulusan Computer Science dari Bina Nusantara University (spesialisasi Software Engineering) dengan pengalaman langsung di application testing, UAT, dan release support untuk sistem enterprise. Saat ini aku IT Digital Intern di Sinar Mas Agribusiness and Food, menjembatani tim bisnis dan developer pada platform ITSM lewat workflow testing, issue tracking, dokumentasi teknis, dan analisis data operasional.",
    en: "I'm a Computer Science graduate of Bina Nusantara University (Software Engineering specialization) with hands-on experience in application testing, UAT, and release support across enterprise systems. I'm currently an IT Digital Intern at Sinar Mas Agribusiness and Food, bridging business teams and developers on an ITSM platform through workflow testing, issue tracking, technical documentation, and operational data analysis.",
  },
  {
    id: "Sebelumnya aku mendukung banyak proyek UAT lewat otomasi CI/CD (Jenkins, Kubernetes, Git) di industri keuangan. Aku juga punya dasar kuat di Machine Learning dan computer vision lewat riset sistem pengenalan cerdas, termasuk skripsi tentang pengenalan Bahasa Isyarat Indonesia.",
    en: "Previously I supported many UAT projects through CI/CD automation (Jenkins, Kubernetes, Git) in financial services. I also have a strong foundation in Machine Learning and computer vision through research on intelligent recognition systems, including my thesis on Indonesian Sign Language recognition.",
  },
];

export const FACTS: { label: L; value: L }[] = [
  { label: { id: "Status", en: "Status" }, value: { id: "IT Digital Intern, terbuka untuk peluang kerja", en: "IT Digital Intern, open to job opportunities" } },
  { label: { id: "Pendidikan", en: "Education" }, value: { id: "Lulusan Computer Science (Software Engineering), BINUS", en: "Computer Science (Software Engineering) graduate, BINUS" } },
  { label: { id: "Fokus", en: "Focus" }, value: { id: "Testing & UAT, CI/CD, machine learning", en: "Testing & UAT, CI/CD, machine learning" } },
  { label: { id: "Lokasi", en: "Location" }, value: { id: "Indonesia", en: "Indonesia" } },
];

type SkillItem = string | L;
export const SKILLS: { group: L; items: SkillItem[] }[] = [
  { group: { id: "Data & Analitik", en: "Data & Analytics" }, items: ["Python", "R", "Excel", "Looker Studio", "Tableau", "Power BI", "SQL", "SSIS"] },
  { group: { id: "Pengembangan Software", en: "Software Development" }, items: ["React", "Next.js", "Laravel", "PHP", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Java", "C"] },
  { group: { id: "DevOps & Testing", en: "DevOps & Testing" }, items: ["Jenkins", "Kubernetes", "Git", "CI/CD", "Jira", "UAT & QA Testing"] },
  { group: { id: "Desain & Produktivitas", en: "Design & Productivity" }, items: ["Figma", "PowerPoint", "Canva"] },
  {
    group: { id: "Soft Skill", en: "Soft Skills" },
    items: [
      { id: "Komunikasi", en: "Communication" },
      { id: "Pemecahan Masalah", en: "Problem Solving" },
      { id: "Kerja Sama Tim", en: "Teamwork" },
      { id: "Manajemen Waktu", en: "Time Management" },
      { id: "Adaptabilitas", en: "Adaptability" },
      { id: "Kepemimpinan", en: "Leadership" },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  summary: L;
  stack: string[];
  year: string;
  demo?: string;
  repo?: string;
  paper?: string;
  confidential?: boolean;
  image?: { src: string; alt: L; w: number; h: number };
  thumb?: string;
  problem?: L;
  thinking?: L;
  role?: L;
  workflow?: L[];
  impact?: L;
};

export const PROJECTS: Project[] = [
  {
    slug: "it-helpdesk-dashboard",
    title: "IT-Helpdesk Dashboard",
    summary: {
      id: "Dashboard untuk memantau tiket IT (Incident dan Work Order): volume tiket, kepatuhan SLA response dan resolution, serta backlog berdasarkan umur tiket.",
      en: "A dashboard for monitoring IT tickets (Incidents and Work Orders): ticket volume, SLA response and resolution compliance, and backlog by age.",
    },
    stack: ["Power BI", "DAX", "Data Analysis", "Data Visualization"],
    year: "2026",
    thumb: "/projects/helpdesk/helpdesk-dashboard.png",
    confidential: true,
    image: {
      src: "/projects/helpdesk/helpdesk-dashboard.png",
      alt: { id: "Ringkasan enam halaman IT-Helpdesk Dashboard (data disamarkan)", en: "Overview of the six pages of the IT-Helpdesk Dashboard (anonymized)" },
      w: 3540,
      h: 1919,
    },
    problem: {
      id: "Data tiket tersebar di dua sistem (arsip lama dan platform ITSM yang berjalan), sehingga sulit melihat gambaran utuh volume tiket, kecepatan respons, dan tiket yang menumpuk.",
      en: "Ticket data was spread across two systems (a legacy archive and the live ITSM platform), making it hard to see the full picture of ticket volume, response speed, and piled-up tickets.",
    },
    thinking: {
      id: "Aku memetakan dulu kedua sumber data dan definisi SLA-nya sebelum membuat visual apa pun. Fokusku menampilkan metrik yang benar-benar dipakai tim Ops & Support, bukan sekadar banyak grafik: status tiket, waktu respons, waktu penyelesaian, dan umur backlog.",
      en: "I mapped both data sources and their SLA definitions before building any visual. My focus was on the metrics Ops & Support actually use, not just more charts: ticket status, response time, resolution time, and backlog age.",
    },
    role: {
      id: "IT Digital Intern",
      en: "IT Digital Intern",
    },
    workflow: [
      { id: "Mengumpulkan dan merapikan data tiket Incident dan Work Order dari dua sumber.", en: "Collected and cleaned Incident and Work Order ticket data from two sources." },
      { id: "Membuat data model dan measure DAX untuk SLA response dan SLA resolution.", en: "Built the data model and DAX measures for SLA response and SLA resolution." },
      { id: "Membuat aging backlog dan beban per assignee, dipisah untuk antrean IT dan antrean bisnis.", en: "Built backlog aging and per-assignee workload views, split into IT and business queues." },
      { id: "Menyusun enam halaman dengan filter per source, tipe tiket, dan periode.", en: "Designed six report pages with filters for source, ticket type, and period." },
      { id: "Menyajikan hasilnya untuk laporan Ops & Support.", en: "Presented the results for Ops & Support reporting." },
    ],
    impact: {
      id: "Tim mendapat satu tampilan untuk memantau volume tiket, kepatuhan SLA, dan backlog lama, lengkap dengan daftar tiket yang perlu ditindaklanjuti.",
      en: "The team gained a single view to monitor ticket volume, SLA compliance, and aging backlog, with drill-down lists of tickets to follow up.",
    },
  },
  {
    slug: "robustness-sign-language",
    title: "Robustness of Sign Language Recognition",
    summary: {
      id: "Skripsi: sistem pengenalan Bahasa Isyarat Indonesia berbasis LSTM dan computer vision untuk mendukung aksesibilitas, dengan membandingkan beberapa konfigurasi model AI untuk menemukan pendekatan yang andal di dunia nyata.",
      en: "Undergraduate thesis: an LSTM-based Indonesian Sign Language recognition system using computer vision to support accessibility, comparing several AI model configurations to find approaches that hold up in real-world use.",
    },
    stack: ["Python", "LSTM", "MediaPipe", "Computer Vision", "Machine Learning"],
    year: "2026",
    paper: "https://ieeexplore.ieee.org/document/11712735",
    role: { id: "Peneliti dan penulis pertama (bersama Azani Cempaka Sari)", en: "Researcher and first author (with Azani Cempaka Sari)" },
    problem: {
      id: "Penelitian sebelumnya menunjukkan akurasi tinggi untuk pengenalan gestur SIBI (Sistem Isyarat Bahasa Indonesia) dengan landmark MediaPipe Holistic dan LSTM, tetapi hanya diuji pada kondisi bersih. Di dunia nyata ekstraksi landmark bisa tidak stabil karena noise dan landmark yang terhalang (occlusion), dan ketahanan model terhadap kondisi itu belum banyak dievaluasi.",
      en: "Earlier work showed high accuracy for SIBI (Indonesian Sign System) gesture recognition using MediaPipe Holistic landmarks and LSTM, but only under clean conditions. In real use, landmark extraction can become unstable because of noise and occluded landmarks, and how well the model holds up under those conditions had been evaluated very little.",
    },
    thinking: {
      id: "Aku tidak hanya mengejar akurasi pada data bersih, tetapi bertanya seberapa andal model saat input terganggu. Karena itu aku mereproduksi model dari penelitian acuan sebagai baseline, lalu membandingkannya dengan model berdata kustom dan model dengan pelatihan yang sadar gangguan (perturbation-aware), diuji pada beberapa jenis gangguan.",
      en: "Instead of only chasing accuracy on clean data, I asked how reliable the model is when its input is disturbed. So I reproduced the reference study's model as a baseline, then compared it with a custom-dataset model and a perturbation-aware training model, tested under several kinds of perturbation.",
    },
    workflow: [
      { id: "Mereproduksi model MediaPipe-LSTM dari penelitian acuan sebagai baseline.", en: "Reproduced the MediaPipe-LSTM model from the reference study as a baseline." },
      { id: "Membangun model dengan dataset kustom sebagai pembanding.", en: "Built a model on a custom dataset for comparison." },
      { id: "Mengevaluasi ketiga konfigurasi model pada kondisi bersih dan di bawah gangguan, terutama Gaussian noise dan occlusion landmark.", en: "Evaluated the three model configurations on clean data and under perturbations, mainly Gaussian noise and landmark occlusion." },
      { id: "Mengeksplorasi strategi peningkatan ketahanan secara bertahap: offline augmentation, semi on-the-fly perturbation, curriculum-based perturbation scheduling, dan simulasi gangguan lokal yang realistis.", en: "Progressively explored robustness strategies: offline augmentation, semi on-the-fly perturbation generation, curriculum-based perturbation scheduling, and realistic localized perturbation simulation." },
      { id: "Menulis temuannya menjadi paper yang dipublikasikan di IEEE.", en: "Wrote up the findings as a paper published on IEEE." },
    ],
    impact: {
      id: "Model baseline hasil reproduksi mencapai akurasi 91,8% pada kondisi bersih tetapi turun drastis saat ada Gaussian noise dan occlusion. Model dengan pelatihan sadar gangguan mencapai 96,1% pada kondisi bersih, serta 61,8% pada noise level 0,05 dan 53,2% pada occlusion level 0,1. Kesimpulannya, pelatihan semi on-the-fly membantu ketahanan model terhadap gangguan, dan adaptasi terhadap ekstraksi landmark yang tidak stabil masih perlu terus ditingkatkan.",
      en: "The reproduced baseline reached 91.8% clean-condition accuracy but degraded significantly under Gaussian noise and occlusion. The perturbation-aware model reached 96.1% on clean data, plus 61.8% at noise level 0.05 and 53.2% at occlusion level 0.1. In conclusion, semi on-the-fly training helps robustness to perturbations, and adapting to unstable landmark extraction still needs further improvement.",
    },
  },
  {
    slug: "bookexchange",
    title: "BookExchange",
    summary: {
      id: "Toko buku online berbasis Laravel dari proyek kelompok kuliah: pembeli bisa mencari buku, melihat detail, dan checkout, sementara admin mengelola buku, kategori, dan pesanan. Aku merapikan codebase-nya sampai jalan end-to-end, lengkap dengan test dan REST API.",
      en: "A Laravel online bookstore from a university group project: shoppers search books, view details, and check out, while admins manage books, categories, and orders. I cleaned up the codebase until it worked end to end, with tests and a REST API.",
    },
    stack: ["Laravel", "PHP", "Blade", "Bootstrap", "SQLite/MySQL", "PHPUnit", "REST API"],
    year: "2024",
    repo: "https://github.com/GawainXOXO/bookexchangeAOL",
    thumb: "/projects/bookexchange/bookexchange-showcase.jpg",
    image: {
      src: "/projects/bookexchange/bookexchange-showcase.jpg",
      alt: { id: "Halaman koleksi, halaman admin, dan dua tampilan ponsel BookExchange", en: "BookExchange collection page, admin page, and two phone views" },
      w: 3898,
      h: 1000,
    },
    role: { id: "Back-End Developer", en: "Back-End Developer" },
    problem: {
      id: "Versi awal proyek kelompok tidak bisa dipakai: 7 dari 9 halaman error dan 2 sisanya kosong. Nama kolom database berbeda-beda antara migration, model, dan form, sehingga menyimpan buku selalu gagal. Beberapa view dan method controller belum dibuat, path gambar salah, dan validasi seperti ISBN tidak masuk akal.",
      en: "The original group project was unusable: 7 of 9 pages crashed and the other 2 were blank. Column names differed between migrations, models, and forms, so saving a book always failed. Several views and controller methods were missing, image paths were wrong, and validation such as the ISBN rule made no sense.",
    },
    thinking: {
      id: "Aku mencatat dulu status setiap halaman sebelum mengubah apa pun, lalu memperbaiki dari fondasinya: skema database dan relasi model. Setelah data konsisten, controller dipisah per peran (pembeli, admin, API) dan validasi dikumpulkan di Form Request supaya halaman admin dan API memakai aturan yang sama. Test ditulis untuk tiap alur agar perbaikan tidak rusak lagi.",
      en: "I first recorded the status of every page before changing anything, then fixed from the foundation: the database schema and model relationships. Once the data was consistent, I split controllers by role (shopper, admin, API) and moved validation into Form Requests so the admin pages and the API share the same rules. I wrote tests for each flow so the fixes stay fixed.",
    },
    workflow: [
      { id: "Menyamakan nama kolom di migration, model, seeder, dan form, serta memperbaiki relasi Eloquent.", en: "Unified column names across migrations, models, seeders, and forms, and fixed the Eloquent relationships." },
      { id: "Memisah controller menjadi halaman pembeli, panel admin, dan REST API, dengan validasi di Form Request.", en: "Split controllers into shopper pages, an admin panel, and a REST API, with validation in Form Requests." },
      { id: "Membuat view yang hilang (koleksi, detail, checkout, edit, kategori, pembeli) dengan satu layout dan komponen form.", en: "Built the missing views (collection, detail, checkout, edit, categories, buyers) with one layout and shared form components." },
      { id: "Membuat checkout dengan transaksi database dan row lock agar stok tidak bisa minus.", en: "Implemented checkout with a database transaction and row lock so stock can never go negative." },
      { id: "Menambahkan 14 feature test, GitHub Actions, dan README dengan screenshot serta cara menjalankan.", en: "Added 14 feature tests, GitHub Actions, and a README with screenshots and setup steps." },
    ],
    impact: {
      id: "Semua halaman berjalan dari katalog sampai checkout dan panel admin, 14 test lulus, dan proyek bisa dijalankan siapa saja dengan beberapa perintah karena default-nya SQLite.",
      en: "Every page works from catalog to checkout and the admin panel, all 14 tests pass, and anyone can run the project with a few commands since it defaults to SQLite.",
    },
  },
  {
    slug: "frontend-react",
    title: "Front-End Website Projects",
    summary: {
      id: "Beberapa proyek front-end yang berfokus pada antarmuka intuitif dan ramah pengguna, menerapkan prinsip UI/UX. Termasuk website Jockey's Conference Center (HTML, CSS, JavaScript) yang responsif dari ponsel sampai desktop, plus proyek React.",
      en: "Several front-end projects focused on intuitive, user-friendly interfaces, applying UI/UX principles. Includes the Jockey's Conference Center website (HTML, CSS, JavaScript), fully responsive from phone to desktop, plus React projects.",
    },
    stack: ["React", "HTML", "CSS", "JavaScript", "Responsive Design", "UI/UX"],
    year: "2023",
    repo: "https://github.com/GawainXOXO/Jockey",
    demo: "https://gawainxoxo.github.io/Jockey/",
    thumb: "/projects/jockey/jockey-showcase.jpg",
    image: {
      src: "/projects/jockey/jockey-showcase.jpg",
      alt: { id: "Website Jockey's Conference Center di desktop dan tiga tampilan ponsel", en: "Jockey's Conference Center website on desktop and three phone views" },
      w: 3261,
      h: 1080,
    },
    role: { id: "Front-End Developer", en: "Front-End Developer" },
    problem: {
      id: "Website versi awal hanya nyaman dibuka di layar desktop: di ponsel halaman melebar sampai lebih dari tiga kali lebar layar sehingga harus digeser ke samping, teks mengecil, dan menu tidak terbaca. Selain itu, path aset yang salah membuat gambar dan gaya tidak muncul kalau di-host dari root repo.",
      en: "The original website only worked well on desktop: on a phone the page was over three times the screen width, forcing sideways scrolling, with tiny text and an unreadable menu. Wrong asset paths also meant images and styles failed to load when hosted from the repo root.",
    },
    thinking: {
      id: "Aku mempertahankan desain desktop apa adanya dan menambahkan satu lapisan responsif terpisah (responsive.css) dengan breakpoint untuk laptop, tablet, dan ponsel. Dengan begitu perubahan tidak merusak halaman yang sudah ada, dan tiap halaman cukup memuat satu stylesheet tambahan.",
      en: "I kept the desktop design as is and added a separate responsive layer (responsive.css) with breakpoints for laptop, tablet, and phone. That way nothing breaks on the existing pages, and each page only needs one extra stylesheet.",
    },
    workflow: [
      { id: "Mengukur masalah: lebar halaman 1300 sampai 1800px pada layar ponsel 390px.", en: "Measured the problem: 1300 to 1800px page width on a 390px phone screen." },
      { id: "Memperbaiki path aset, stylesheet, dan script agar situs bisa di-host dari root repo.", en: "Fixed asset, stylesheet, and script paths so the site can be hosted from the repo root." },
      { id: "Membuat layout responsif dan menu hamburger untuk lima halaman (beranda, harga, event, tentang, kontak).", en: "Built responsive layouts and a hamburger menu for the five pages (home, price, events, about, contact)." },
      { id: "Merapikan JavaScript: validasi form kontak hanya berjalan di halaman kontak, pesan error tidak menumpuk.", en: "Cleaned up the JavaScript: contact form validation only runs on the contact page and error messages no longer pile up." },
      { id: "Menguji tampilan di lebar 390, 820, dan 1440px, lalu mempublikasikan demo lewat GitHub Pages.", en: "Tested at 390, 820, and 1440px widths, then published a live demo through GitHub Pages." },
    ],
    impact: {
      id: "Semua halaman muat tanpa scroll horizontal di ponsel, tablet, dan desktop. Pengunjung bisa membuka demo langsung dan mencoba menu serta form, bukan hanya melihat gambar.",
      en: "Every page fits without horizontal scrolling on phone, tablet, and desktop. Visitors can open the live demo and try the menu and form instead of only viewing screenshots.",
    },
  },
];

export const EXPERIENCE: { period: L; title: L; org: string; logo: string; desc: L; points: L[] }[] = [
  {
    period: { id: "Sep 2026 — Sekarang", en: "Sep 2026 — Present" },
    title: { id: "IT Digital Intern", en: "IT Digital Intern" },
    org: "Sinar Mas Agribusiness and Food",
    logo: "/logos/smart-icon.png",
    desc: {
      id: "Menjembatani tim bisnis dan developer pada platform ITSM GAR.",
      en: "Bridging business teams and developers on the GAR ITSM platform.",
    },
    points: [
      { id: "Business–IT liaison: mengumpulkan isu dan kebutuhan, melacak penyelesaian bug, dan mengelola umpan balik sampai tuntas.", en: "Business–IT liaison: gather issues and requirements, track bug resolution, and manage feedback through to closure." },
      { id: "Application testing & UAT pada modul ITSM (Change Request, Incident, Release, Work Order, Contract), termasuk approval flow, search, export, email approval, plus regression testing.", en: "Application testing & UAT on ITSM modules (Change Request, Incident, Release, Work Order, Contract), including approval flows, search, export, email approval, with regression testing." },
      { id: "Menemukan inkonsistensi workflow, celah access control, dan kelemahan validasi sebelum rilis, dengan acuan proses BMC Helix.", en: "Identify workflow inconsistencies, access-control gaps, and validation flaws before release, using the BMC Helix process as reference." },
      { id: "Menulis dokumen UAT, test plan, test case, dan issue log; menganalisis data tiket operasional di Excel untuk laporan Ops & Support.", en: "Write UAT documents, test plans, test cases, and issue logs; analyze operational ticket data in Excel for Ops & Support reports." },
      { id: "Memakai AI untuk prompt engineering, penyusunan dokumen, dan pembuatan test case.", en: "Use AI tools for prompt engineering, document drafting, and test case generation." },
    ],
  },
  {
    period: { id: "Feb 2025 — Feb 2026", en: "Feb 2025 — Feb 2026" },
    title: { id: "DevOps Engineer Intern", en: "DevOps Engineer Intern" },
    org: "PT Adira Dinamika Multi Finance Tbk.",
    logo: "/logos/adira-icon.png",
    desc: {
      id: "Mengotomasi deployment dan mendukung rilis di industri keuangan.",
      en: "Automated deployments and supported releases in financial services.",
    },
    points: [
      { id: "Merancang dan memelihara pipeline CI/CD Jenkins terintegrasi Kubernetes untuk mengotomasi deployment web service.", en: "Designed and maintained Jenkins CI/CD pipelines integrated with Kubernetes to automate web service deployments." },
      { id: "Mendukung banyak proyek UAT dan memastikan kesiapan fitur serta eksekusi deployment berjalan mulus.", en: "Supported many UAT projects, ensuring feature readiness and smooth deployment execution." },
      { id: "Mengoptimalkan alur deployment dan kesiapan UAT, berkontribusi pada pencapaian KPI divisi lewat peningkatan performa yang signifikan.", en: "Optimized deployment workflows and UAT readiness, contributing to division KPI achievement through significant performance improvements." },
      { id: "Membantu rilis produksi dengan deployment yang tepat jadwal.", en: "Assisted production releases with on-schedule deployments." },
      { id: "Ikut integrasi end-to-end sistem enterprise, serta menyiapkan dan memvalidasi data (nasabah, pengguna, pinjaman, pembayaran) untuk skenario UAT.", en: "Took part in end-to-end enterprise system integration, and prepared and validated data (customer, user, loan, payment) for UAT scenarios." },
    ],
  },
  {
    period: { id: "Nov 2023 — Nov 2024", en: "Nov 2023 — Nov 2024" },
    title: { id: "Public Relation Staff", en: "Public Relation Staff" },
    org: "Bina Nusantara Computer Club",
    logo: "/logos/bncc-icon.png",
    desc: {
      id: "Mengelola media sosial BNCC dan kemitraan media.",
      en: "Managed BNCC social media and media partnerships.",
    },
    points: [
      { id: "Mengelola Instagram BNCC dan membuat konten Reels yang menjangkau banyak penonton.", en: "Managed BNCC's Instagram and produced Reels content that reached a wide audience." },
      { id: "Menyusun standar pembuatan konten dan memastikan konten sesuai SOP.", en: "Created content standards and ensured posts followed the SOP." },
      { id: "Berkontribusi pada banyak kemitraan media dalam waktu singkat.", en: "Contributed to many media partnerships in a short time." },
    ],
  },
];

export const EDUCATION: { period: string; school: string; logo: string; major: L; note: L }[] = [
  {
    period: "2022 — 2026",
    school: "Bina Nusantara University (BINUS)",
    logo: "/logos/binus-icon.png",
    major: { id: "S1 Computer Science (Software Engineering)", en: "B.Sc. Computer Science (Software Engineering)" },
    note: {
      id: "IPK 3,39/4,00. Fokus pada Software Engineering, Machine Learning, dan Data Analytics. Skripsi: “Robustness of LSTM-Based Indonesian Sign Language Recognition System.”",
      en: "GPA 3.39/4.00. Emphasis on Software Engineering, Machine Learning, and Data Analytics. Thesis: “Robustness of LSTM-Based Indonesian Sign Language Recognition System.”",
    },
  },
];
