(() => {
  "use strict";

  const STORAGE_KEY = "kai_access_proto_v2";
  const RECENT_KEY = "kai_access_recent_v2";
  const ONBOARD_DONE_KEY = "kai_access_onboard_v2";

  const DEMO_USER = {
    name: "Citra Amalia",
    firstName: "Citra",
    initials: "CA",
    email: "citra@email.com",
    phone: "081234567890",
    nik: "3578015204020001",
    railpoin: 2450,
    tier: "Member Reguler",
    savedPassengers: [
      { title: "Nona", name: "Citra Amalia", nik: "3578015204020001", relation: "Pemilik akun" },
      { title: "Tuan", name: "Bima Pratama", nik: "3578011509980003", relation: "Keluarga" },
      { title: "Nyonya", name: "Rina Lestari", nik: "3578016803750002", relation: "Keluarga" }
    ]
  };

  const ICONS = {
    chevronLeft: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    award: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8.5 13L7 21l5-2.6L17 21l-1.5-8"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 4.22-5.11M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/></svg>`,
    swap: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4M7 4L3 8M7 4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>`,
    minus: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`,
    trainExpress: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 11h14M8 21l2-4M16 21l-2-4M9 14h.01M15 14h.01"/></svg>`,
    trainLocal: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="13" rx="3"/><path d="M6 10h12M9 20l1.5-3M15 20l-1.5-3M10 14h4"/></svg>`,
    plane: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2 3 8l6 4-3 3H4l-1 1 3 2 2 3 1-1v-2l3-3 4 6 1.8-1.8z"/></svg>`,
    qrScan: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>`,
    calendarClock: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 14v2l1.5 1"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h2M3 9h18"/></svg>`,
    users: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M19 19a5 5 0 0 0-3-4.6"/></svg>`,
    help: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3.5M12 17h.01"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
    homeTrain: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/></svg>`,
    ticket: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M13 6v12" stroke-dasharray="2 2"/></svg>`,
    user: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`
  };

  const FALLBACK_STATIONS = [
    { code: "GMR", name: "Gambir", city: "Jakarta Pusat", category: "ANTARKOTA" },
    { code: "PSE", name: "Pasar Senen", city: "Jakarta Pusat", category: "ANTARKOTA" },
    { code: "BD", name: "Bandung", city: "Kota Bandung", category: "ANTARKOTA" },
    { code: "YK", name: "Yogyakarta", city: "DI Yogyakarta", category: "ANTARKOTA" },
    { code: "SLO", name: "Solo Balapan", city: "Surakarta", category: "ANTARKOTA" },
    { code: "SGU", name: "Surabaya Gubeng", city: "Surabaya", category: "ANTARKOTA" },
    { code: "SBI", name: "Surabaya Pasarturi", city: "Surabaya", category: "ANTARKOTA" },
    { code: "ML", name: "Malang", city: "Kota Malang", category: "ANTARKOTA" },
    { code: "SMT", name: "Semarang Tawang", city: "Semarang", category: "ANTARKOTA" },
    { code: "CN", name: "Cirebon", city: "Cirebon", category: "ANTARKOTA" },
    { code: "SDA", name: "Sidoarjo", city: "Sidoarjo", category: "LOKAL" },
    { code: "BG", name: "Bangil", city: "Pasuruan", category: "LOKAL" }
  ];

  const FALLBACK_TRAINS = [
    { id: "TR-GJ-EKS", number: "7002", name: "Gajayana", category: "ANTARKOTA", className: "Eksekutif", subClass: "AA", origin: "GMR", destination: "ML", depart: "18:50", arrive: "06:42", durationMin: 712, price: 615000, seatsLeft: 18, carLabel: "Eksekutif 1", perks: ["Kursi reclining lega", "Stop kontak tiap baris", "Makanan hangat opsional", "Selimut & bantal"] },
    { id: "TR-BW-EKS", number: "58", name: "Brawijaya", category: "ANTARKOTA", className: "Eksekutif", subClass: "AB", origin: "GMR", destination: "ML", depart: "15:40", arrive: "04:05", durationMin: 745, price: 575000, seatsLeft: 9, carLabel: "Eksekutif 3", perks: ["Kursi reclining lega", "Stop kontak tiap baris", "AC dingin merata", "Layanan restorasi"] },
    { id: "TR-MW-BIS", number: "160", name: "Matarmaja Plus", category: "ANTARKOTA", className: "Bisnis", subClass: "BA", origin: "GMR", destination: "ML", depart: "10:15", arrive: "00:35", durationMin: 860, price: 365000, seatsLeft: 24, carLabel: "Bisnis 2", perks: ["Kursi hadap searah", "Stop kontak", "Bagasi kabin luas", "Layanan restorasi"] },
    { id: "TR-MJ-EKO", number: "234", name: "Majapahit", category: "ANTARKOTA", className: "Ekonomi", subClass: "CA", origin: "PSE", destination: "ML", depart: "21:30", arrive: "12:15", durationMin: 885, price: 245000, seatsLeft: 32, carLabel: "Ekonomi New Gen 4", perks: ["Captain seat ergonomis", "AC sentral", "Stop kontak", "Toilet bersih"] },
    { id: "TR-JG-EKS", number: "8", name: "Argo Wilis", category: "ANTARKOTA", className: "Eksekutif", subClass: "AA", origin: "BD", destination: "SGU", depart: "07:40", arrive: "17:23", durationMin: 583, price: 540000, seatsLeft: 14, carLabel: "Eksekutif 1", perks: ["Panorama pegunungan", "Kursi reclining", "Stop kontak", "Restorasi"] },
    { id: "TR-TK-EKS", number: "66", name: "Taksaka", category: "ANTARKOTA", className: "Eksekutif", subClass: "AA", origin: "GMR", destination: "YK", depart: "09:20", arrive: "15:52", durationMin: 392, price: 495000, seatsLeft: 6, carLabel: "Eksekutif 2", perks: ["Wi-Fi onboard", "Kursi premium", "Stop kontak", "Makanan hangat"] },
    { id: "TR-BM-EKS", number: "60", name: "Bima", category: "ANTARKOTA", className: "Eksekutif", subClass: "AA", origin: "GMR", destination: "SGU", depart: "17:00", arrive: "03:20", durationMin: 620, price: 590000, seatsLeft: 11, carLabel: "Eksekutif 1", perks: ["Kursi reclining lega", "Selimut gratis", "Stop kontak", "Restorasi"] },
    { id: "TR-AP-EKO", number: "412", name: "Commuter Line Penataran", category: "LOKAL", className: "Ekonomi", subClass: "L", origin: "SGU", destination: "ML", depart: "07:10", arrive: "09:42", durationMin: 152, price: 12000, seatsLeft: 42, carLabel: "Lokal 2", perks: ["Tarif terjangkau", "AC kabin", "Berhenti stasiun antara", "Boarding cepat"] },
    { id: "TR-AP-EKO2", number: "418", name: "Commuter Line Dhoho", category: "LOKAL", className: "Ekonomi", subClass: "L", origin: "SGU", destination: "ML", depart: "13:05", arrive: "15:40", durationMin: 155, price: 12000, seatsLeft: 29, carLabel: "Lokal 3", perks: ["Tarif terjangkau", "AC kabin", "Jadwal siang nyaman", "Boarding cepat"] },
    { id: "TR-PR-BIS", number: "702", name: "Pandalungan", category: "ANTARKOTA", className: "Eksekutif", subClass: "AB", origin: "GMR", destination: "SBI", depart: "20:05", arrive: "04:55", durationMin: 530, price: 560000, seatsLeft: 15, carLabel: "Eksekutif 1", perks: ["Rute malam", "Kursi reclining", "Stop kontak", "Restorasi"] }
  ];

  const PROMOS = [
    { theme: "dark", title: "Diskon akhir tahun 15%", sub: "Kode: KAI2026 · s.d. 31 Des", code: "KAI2026", detail: "Dapatkan potongan simulasi sebesar 15% (maks. Rp 75.000) untuk kereta Antar Kota kelas Eksekutif dan Bisnis." },
    { theme: "warm", title: "Ekstra 2x Railpoin", sub: "Transaksi QRIS & E-Wallet", code: "POIN2X", detail: "Setiap pembelian tiket melalui QRIS, GoPay, atau ShopeePay mendapatkan poin ganda setelah perjalanan selesai." },
    { theme: "slate", title: "Jadwal liburan padat", sub: "Boarding 60 menit sebelum berangkat", code: "", detail: "Datang lebih awal ke stasiun untuk proses cetak boarding pass atau pemindaian QR langsung di pintu keberangkatan." }
  ];

  const POPULAR_ROUTES = [
    { origin: "GMR", dest: "ML", cat: "ANTARKOTA", label: "Gambir → Malang", sub: "Mulai Rp 245.000", price: "Rp 245.000" },
    { origin: "GMR", dest: "YK", cat: "ANTARKOTA", label: "Gambir → Yogyakarta", sub: "Mulai Rp 495.000", price: "Rp 495.000" },
    { origin: "BD", dest: "SGU", cat: "ANTARKOTA", label: "Bandung → Surabaya", sub: "Mulai Rp 540.000", price: "Rp 540.000" },
    { origin: "SGU", dest: "ML", cat: "LOKAL", label: "Surabaya → Malang", sub: "Commuter lokal", price: "Rp 12.000" }
  ];

  const NOTIFICATIONS = [
    { title: "Boarding pass digital aktif", body: "Gunakan kode QR pada menu E-Ticket untuk memindai langsung di gerbang keberangkatan.", time: "Hari ini · 08:30" },
    { title: "Railpoin bertambah +150", body: "Bonus keaktifan bulanan telah masuk ke akun Citra Amalia.", time: "Kemarin · 14:15" },
    { title: "Info jadwal liburan", body: "Tersedia tambahan perjalanan kereta Eksekutif lintas Jawa selama akhir Desember 2026.", time: "20 Des · 10:00" }
  ];

  const CLASS_META = {
    Eksekutif: { desc: "Kursi reclining lega, stop kontak tiap baris, dan fasilitas selimut.", est: 575000, perks: ["Reclining", "Stop kontak", "Restorasi"] },
    Bisnis: { desc: "Ruang kaki lapang dengan pendingin udara merata dan harga hemat.", est: 365000, perks: ["AC", "Stop kontak", "Bagasi luas"] },
    Ekonomi: { desc: "Tarif paling ekonomis untuk perjalanan antar kota maupun lokal.", est: 245000, perks: ["AC sentral", "Captain seat", "Hemat"] }
  };

  const PAYMENT_METHODS = {
    ewallet: [
      { id: "gopay", name: "GoPay", short: "GP", cls: "gopay", desc: "Konfirmasi instan via aplikasi Gojek (simulasi)" },
      { id: "shopeepay", name: "ShopeePay", short: "SP", cls: "shopeepay", desc: "Bayar cepat pakai saldo ShopeePay (simulasi)" },
      { id: "qris", name: "QRIS", short: "QR", cls: "qris", desc: "Pindai kode QR dari aplikasi bank atau e-wallet" }
    ],
    bank: [
      { id: "va", name: "Virtual Account", short: "VA", cls: "va", desc: "Transfer otomatis BCA, Mandiri, BRI, atau BNI" }
    ]
  };

  const VA_BANKS = [
    { id: "BCA", prefix: "88081" },
    { id: "Mandiri", prefix: "89012" },
    { id: "BRI", prefix: "87704" },
    { id: "BNI", prefix: "88109" }
  ];

  const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const DAY_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const state = {
    currentView: "view-splash",
    loggedIn: false,
    user: { ...DEMO_USER },
    stations: [...FALLBACK_STATIONS],
    trains: [...FALLBACK_TRAINS],
    orders: [],
    onboardIndex: 0,
    otpCode: "",
    otpChannel: "WhatsApp",
    otpSeconds: 30,
    otpInterval: null,
    notifUnread: true,
    search: {
      category: "ANTARKOTA",
      tripType: "ONEWAY",
      origin: "GMR",
      destination: "ML",
      date: "2026-12-23",
      passengers: 1,
      infants: 0,
      seatClass: "Eksekutif",
      sort: "earliest",
      filterClass: "ALL"
    },
    calMonth: 11,
    calYear: 2026,
    tempDate: "2026-12-23",
    tempPax: 1,
    tempInf: 0,
    tempClass: "Eksekutif",
    selectedTrain: null,
    detailTab: "trip",
    passengerDraft: [],
    notifyEticket: true,
    activeSeatPaxIdx: 0,
    selectedSeats: [],
    occupiedSeats: [],
    activeOrder: null,
    selectedPayment: "gopay",
    selectedVaBank: "BCA",
    ordersFilter: "ALL",
    ordersQuery: "",
    instInterval: null,
    instRemainSec: 86400,
    recentSearches: []
  };

  /* ---------- Utilities ---------- */
  const $ = (id) => document.getElementById(id);
  const esc = (str) => String(str ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const formatRupiah = (num) => "Rp " + Number(num || 0).toLocaleString("id-ID");

  function parseISO(iso) {
    const [y, m, d] = String(iso || "2026-12-23").split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function toISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDays(iso, offset) {
    const dt = parseISO(iso);
    dt.setDate(dt.getDate() + offset);
    return toISO(dt);
  }

  function formatDateShort(iso) {
    const dt = parseISO(iso);
    return `${dt.getDate()} ${MONTH_SHORT[dt.getMonth()]} ${dt.getFullYear()}`;
  }

  function formatDateDay(iso) {
    const dt = parseISO(iso);
    return `${DAY_SHORT[dt.getDay()]}, ${dt.getDate()} ${MONTH_SHORT[dt.getMonth()]} ${dt.getFullYear()}`;
  }

  function formatDuration(min) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m ? `${h}j ${m}m` : `${h}j`;
  }

  function getStation(code) {
    return state.stations.find((s) => s.code === code) || { code, name: code, city: "" };
  }

  function hashSeed(text) {
    let h = 2166136261;
    const s = String(text || "KAI");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function generateQrSvg(text, size = 148) {
    const n = 21;
    const cell = size / n;
    let seed = hashSeed(text);
    const rects = [];

    const isFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

    const drawFinder = (r0, c0) => {
      rects.push(`<rect x="${c0 * cell}" y="${r0 * cell}" width="${7 * cell}" height="${7 * cell}" fill="#0d2149"/>`);
      rects.push(`<rect x="${(c0 + 1) * cell}" y="${(r0 + 1) * cell}" width="${5 * cell}" height="${5 * cell}" fill="#ffffff"/>`);
      rects.push(`<rect x="${(c0 + 2) * cell}" y="${(r0 + 2) * cell}" width="${3 * cell}" height="${3 * cell}" fill="#0d2149"/>`);
    };

    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (isFinder(r, c)) continue;
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        if ((seed & 1) === 1 || (r === 6 && c % 2 === 0) || (c === 6 && r % 2 === 0)) {
          rects.push(`<rect x="${(c * cell).toFixed(2)}" y="${(r * cell).toFixed(2)}" width="${(cell + 0.05).toFixed(2)}" height="${(cell + 0.05).toFixed(2)}" fill="#0d2149"/>`);
        }
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Kode QR ${esc(text)}"><rect width="${size}" height="${size}" fill="#ffffff"/>${rects.join("")}</svg>`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function openSheet(title, html) {
    $("sheet-title").textContent = title;
    $("sheet-body").innerHTML = html;
    $("sheet-backdrop").classList.remove("hidden");
    $("bottom-sheet").classList.remove("hidden");
  }

  function closeSheet() {
    $("sheet-backdrop").classList.add("hidden");
    $("bottom-sheet").classList.add("hidden");
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        loggedIn: state.loggedIn,
        orders: state.orders,
        search: state.search,
        notifUnread: state.notifUnread
      }));
      localStorage.setItem(RECENT_KEY, JSON.stringify(state.recentSearches.slice(0, 4)));
    } catch (_) {}
  }

  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw) {
        if (typeof raw.loggedIn === "boolean") state.loggedIn = raw.loggedIn;
        if (Array.isArray(raw.orders)) state.orders = raw.orders;
        if (raw.search) state.search = { ...state.search, ...raw.search };
        if (typeof raw.notifUnread === "boolean") state.notifUnread = raw.notifUnread;
      }
      const rec = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      if (Array.isArray(rec)) state.recentSearches = rec;
    } catch (_) {}
  }

  function seedDefaultOrderIfEmpty() {
    if (state.orders.length) return;
    state.orders.push({
      id: "KAI-261221-8421",
      bookingCode: "GX94K2",
      status: "PAID",
      createdAt: Date.now() - 86400000 * 2,
      expiresAt: Date.now() - 86400000,
      paidAt: Date.now() - 86400000 * 2 + 600000,
      train: FALLBACK_TRAINS[0],
      date: "2026-12-23",
      passengers: [{ title: "Nona", name: DEMO_USER.name, nik: DEMO_USER.nik, phone: DEMO_USER.phone, email: DEMO_USER.email }],
      infants: 0,
      seats: ["4A"],
      notifyEticket: true,
      paymentMethod: "QRIS",
      total: 615000
    });
    saveLocal();
  }

  /* ---------- API Sync (Kompatibel server.js + fallback otomatis) ---------- */
  async function apiTry(url, options) {
    try {
      const res = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  }

  async function syncFromServer() {
    const [stRes, trRes, ordRes] = await Promise.all([
      apiTry("/api/stations"),
      apiTry("/api/trains"),
      apiTry("/api/orders")
    ]);

    const stList = Array.isArray(stRes) ? stRes : stRes?.stations || stRes?.data;
    if (Array.isArray(stList) && stList.length) {
      state.stations = stList.map((s) => ({
        code: s.code || s.id,
        name: s.name || s.label || s.code,
        city: s.city || "",
        category: s.category || "ANTARKOTA"
      }));
    }

    const trList = Array.isArray(trRes) ? trRes : trRes?.trains || trRes?.schedules || trRes?.data;
    if (Array.isArray(trList) && trList.length) {
      state.trains = trList.map((t, i) => ({
        id: t.id || `TR-${i}`,
        number: t.number || t.code || String(100 + i),
        name: t.name || t.trainName || "Kereta",
        category: t.category || "ANTARKOTA",
        className: t.className || t.class || "Eksekutif",
        subClass: t.subClass || "AA",
        origin: t.origin || t.from || "GMR",
        destination: t.destination || t.to || "ML",
        depart: t.depart || t.departureTime || "08:00",
        arrive: t.arrive || t.arrivalTime || "14:00",
        durationMin: Number(t.durationMin || 360),
        price: Number(t.price || 350000),
        seatsLeft: Number(t.seatsLeft ?? 20),
        carLabel: t.carLabel || `${t.className || "Eksekutif"} 1`,
        perks: Array.isArray(t.perks) ? t.perks : ["Kursi nyaman", "AC kabin", "Stop kontak", "Restorasi"]
      }));
    }

    const ordList = Array.isArray(ordRes) ? ordRes : ordRes?.orders || ordRes?.data;
    if (Array.isArray(ordList) && ordList.length) {
      const merged = [...ordList];
      state.orders.forEach((localOrd) => {
        if (!merged.some((o) => o.id === localOrd.id)) merged.push(localOrd);
      });
      state.orders = merged;
      saveLocal();
    } else {
      seedDefaultOrderIfEmpty();
    }
  }

  /* ---------- Icon Hydration ---------- */
  function hydrateIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
    document.querySelectorAll(".icon-btn[data-back]").forEach((btn) => {
      btn.innerHTML = ICONS.chevronLeft;
    });
    $("sheet-close").innerHTML = ICONS.close;
    $("clear-origin-input").innerHTML = ICONS.close;
    $("clear-destination-input").innerHTML = ICONS.close;
    $("btn-toggle-pw").innerHTML = ICONS.eye;
    $("cal-prev").innerHTML = ICONS.chevronLeft;
    $("cal-next").innerHTML = ICONS.chevronRight;
    $("pax-minus").innerHTML = ICONS.minus;
    $("pax-plus").innerHTML = ICONS.plus;
    $("inf-minus").innerHTML = ICONS.minus;
    $("inf-plus").innerHTML = ICONS.plus;

    const labels = ["Data", "Kursi", "Ringkasan", "Bayar"];
    document.querySelectorAll(".step-bar").forEach((bar) => {
      const current = Number(bar.dataset.step || 1);
      bar.innerHTML = labels
        .map((lbl, idx) => {
          const n = idx + 1;
          const cls = n < current ? "done" : n === current ? "current" : "";
          return `<span class="step-seg ${cls}">${lbl}</span>`;
        })
        .join("");
    });
  }

  /* ---------- Navigation ---------- */
  const TAB_VIEWS = new Set(["view-home", "view-orders", "view-account"]);

  function showView(viewId) {
    if (viewId !== "view-otp") stopOtpTimer();
    if (viewId !== "view-instruction") stopInstTimer();

    document.querySelectorAll(".screen").forEach((s) => s.classList.add("hidden"));
    const target = $(viewId);
    if (!target) return;
    target.classList.remove("hidden");
    state.currentView = viewId;

    $("screen-viewport").scrollTop = 0;

    const showNav = TAB_VIEWS.has(viewId);
    $("bottom-nav").classList.toggle("hidden", !showNav);
    document.querySelectorAll("#bottom-nav .nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.nav === viewId);
    });

    if (viewId === "view-home") renderHome();
    if (viewId === "view-search") renderSearchForm();
    if (viewId === "view-origin") renderStationList("origin");
    if (viewId === "view-destination") renderStationList("destination");
    if (viewId === "view-date") renderCalendarView();
    if (viewId === "view-class") renderClassOptions();
    if (viewId === "view-results") renderResults();
    if (viewId === "view-detail") renderDetail();
    if (viewId === "view-passenger") renderPassengerForms();
    if (viewId === "view-seats") renderSeatMap();
    if (viewId === "view-summary") renderSummary();
    if (viewId === "view-confirm") renderConfirm();
    if (viewId === "view-payment") renderPaymentView();
    if (viewId === "view-instruction") renderInstructionView();
    if (viewId === "view-success") renderSuccessView();
    if (viewId === "view-ticket") renderTicketView();
    if (viewId === "view-orders") renderOrdersView();
    if (viewId === "view-account") renderAccountView();
  }

  /* ---------- 2. Onboarding ---------- */
  function initOnboarding() {
    const dots = $("onboard-dots");
    dots.innerHTML = [0, 1, 2]
      .map((i) => `<button type="button" class="onboard-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`)
      .join("");
    dots.querySelectorAll(".onboard-dot").forEach((d) => {
      d.addEventListener("click", () => setOnboardSlide(Number(d.dataset.slide)));
    });
  }

  function setOnboardSlide(index) {
    state.onboardIndex = Math.max(0, Math.min(2, index));
    $("onboard-track").style.transform = `translateX(-${state.onboardIndex * 100}%)`;
    document.querySelectorAll(".onboard-dot").forEach((d, i) => {
      d.classList.toggle("active", i === state.onboardIndex);
    });
    $("btn-onboard-next").textContent = state.onboardIndex === 2 ? "Mulai sekarang" : "Lanjut";
  }

  /* ---------- 4. OTP ---------- */
  function generateOtp() {
    state.otpCode = String(Math.floor(100000 + Math.random() * 900000));
    $("otp-demo-code").textContent = state.otpCode.replace(/(\d{3})(\d{3})/, "$1 $2");
    const inputs = getOtpInputs();
    inputs.forEach((inp) => {
      inp.value = "";
      inp.classList.remove("filled");
    });
    $("otp-err").classList.add("hidden");
    startOtpTimer(30);
    setTimeout(() => inputs[0]?.focus(), 180);
  }

  function getOtpInputs() {
    return Array.from(document.querySelectorAll("#otp-boxes input"));
  }

  function stopOtpTimer() {
    clearInterval(state.otpInterval);
    state.otpInterval = null;
  }

  function startOtpTimer(sec) {
    stopOtpTimer();
    state.otpSeconds = sec;
    const total = sec;
    const resendBtn = $("btn-resend-otp");
    const fill = $("otp-progress-fill");

    const update = () => {
      const mm = String(Math.floor(state.otpSeconds / 60)).padStart(2, "0");
      const ss = String(state.otpSeconds % 60).padStart(2, "0");
      $("otp-timer").textContent = `${mm}:${ss}`;
      fill.style.transform = `scaleX(${Math.max(0, state.otpSeconds / total)})`;
      if (state.otpSeconds <= 0) {
        stopOtpTimer();
        resendBtn.disabled = false;
        resendBtn.innerHTML = "Kirim ulang kode sekarang";
      } else {
        resendBtn.disabled = true;
        resendBtn.innerHTML = `Kirim ulang kode (<span id="otp-timer" class="tabular">${mm}:${ss}</span>)`;
      }
    };

    update();
    state.otpInterval = setInterval(() => {
      state.otpSeconds -= 1;
      update();
    }, 1000);
  }

  function bindOtpInputs() {
    const inputs = getOtpInputs();
    inputs.forEach((inp, idx) => {
      inp.addEventListener("input", (e) => {
        const clean = e.target.value.replace(/\D/g, "");
        if (!clean) {
          inp.value = "";
          inp.classList.remove("filled");
          return;
        }
        if (clean.length > 1) {
          clean.slice(0, 6).split("").forEach((ch, off) => {
            if (inputs[off]) {
              inputs[off].value = ch;
              inputs[off].classList.add("filled");
            }
          });
          inputs[Math.min(clean.length, 6) - 1]?.focus();
        } else {
          inp.value = clean;
          inp.classList.add("filled");
          if (idx < inputs.length - 1) inputs[idx + 1].focus();
        }
        $("otp-err").classList.add("hidden");
      });

      inp.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !inp.value && idx > 0) {
          inputs[idx - 1].value = "";
          inputs[idx - 1].classList.remove("filled");
          inputs[idx - 1].focus();
        } else if (e.key === "ArrowLeft" && idx > 0) {
          inputs[idx - 1].focus();
        } else if (e.key === "ArrowRight" && idx < inputs.length - 1) {
          inputs[idx + 1].focus();
        } else if (e.key === "Enter") {
          verifyOtp();
        }
      });

      inp.addEventListener("paste", (e) => {
        e.preventDefault();
        const digits = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
        digits.split("").forEach((ch, off) => {
          if (inputs[off]) {
            inputs[off].value = ch;
            inputs[off].classList.add("filled");
          }
        });
        if (digits.length) inputs[Math.min(digits.length, 6) - 1].focus();
      });
    });
  }

  function verifyOtp() {
    const val = getOtpInputs().map((i) => i.value.trim()).join("");
    const box = $("otp-boxes");
    const err = $("otp-err");
    if (val.length < 6) {
      err.textContent = "Lengkapi 6 digit kode verifikasi.";
      err.classList.remove("hidden");
      triggerShake(box);
      return;
    }
    if (val !== state.otpCode) {
      err.textContent = "Kode tidak sesuai. Gunakan kode simulasi atau tekan Isi otomatis.";
      err.classList.remove("hidden");
      triggerShake(box);
      return;
    }
    err.classList.add("hidden");
    state.loggedIn = true;
    saveLocal();
    showToast(`Verifikasi berhasil via ${state.otpChannel}`);
    showView("view-home");
  }

  function triggerShake(el) {
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
  }

  /* ---------- 5. Beranda ---------- */
  function renderHome() {
    $("home-greeting").textContent = `Halo, ${state.user.firstName}`;
    $("home-avatar").textContent = state.user.initials;
    $("notif-dot").classList.toggle("hidden", !state.notifUnread);

    const o = getStation(state.search.origin);
    const d = getStation(state.search.destination);
    $("quick-route-label").textContent = `${o.name} ke ${d.name} · ${formatDateShort(state.search.date)} · ${state.search.passengers} pnp`;

    $("promo-strip").innerHTML = PROMOS.map(
      (p, i) => `
      <button type="button" class="promo-card ${p.theme}" data-promo="${i}">
        <strong>${esc(p.title)}</strong>
        <span>${esc(p.sub)}</span>
        <i class="promo-bg-shape" aria-hidden="true"></i>
      </button>`
    ).join("");

    $("promo-strip").querySelectorAll(".promo-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PROMOS[Number(btn.dataset.promo)];
        openSheet(
          p.title,
          `<p class="body-muted">${esc(p.detail)}</p>
          ${p.code ? `<div class="copy-box"><strong class="tabular">${esc(p.code)}</strong><button type="button" class="btn-soft" id="sheet-copy-promo">Salin kode</button></div>` : ""}`
        );
        $("sheet-copy-promo")?.addEventListener("click", () => {
          navigator.clipboard?.writeText(p.code).catch(() => {});
          showToast(`Kode ${p.code} disalin`);
        });
      });
    });

    $("popular-routes").innerHTML = POPULAR_ROUTES.map(
      (r, i) => `
      <button type="button" class="popular-card" data-pop="${i}">
        <div class="popular-route">${esc(r.label)}</div>
        <div class="meta-text">${esc(r.sub)}</div>
        <div class="popular-price tabular">${esc(r.price)}</div>
      </button>`
    ).join("");

    $("popular-routes").querySelectorAll(".popular-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = POPULAR_ROUTES[Number(btn.dataset.pop)];
        state.search.category = r.cat;
        state.search.origin = r.origin;
        state.search.destination = r.dest;
        state.search.seatClass = r.cat === "LOKAL" ? "Ekonomi" : "Eksekutif";
        saveLocal();
        showView("view-search");
      });
    });

    const latest = [...state.orders].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))[0];
    const recentWrap = $("home-recent-order");
    if (!latest) {
      recentWrap.innerHTML = `<div class="empty-pass-card">Belum ada pesanan. Mulai cari jadwal kereta untuk perjalanan pertama Anda.</div>`;
    } else {
      recentWrap.innerHTML = renderOrderCardHtml(latest);
      recentWrap.querySelector(".order-card").addEventListener("click", () => openOrderDetail(latest));
    }
  }

  function openCheckBookingSheet() {
    openSheet(
      "Cek kode booking",
      `<p class="body-muted">Masukkan 6 karakter kode booking atau nomor pesanan untuk memeriksa status tiket.</p>
      <div class="form-group">
        <label for="check-code-input">Kode booking / pesanan</label>
        <input id="check-code-input" type="text" placeholder="Contoh: GX94K2" value="${esc(state.orders[0]?.bookingCode || "")}" />
        <p id="check-code-err" class="field-error hidden"></p>
      </div>
      <button id="btn-submit-check" type="button" class="btn btn-primary btn-block">Cari tiket</button>`
    );

    $("btn-submit-check").addEventListener("click", async () => {
      const q = $("check-code-input").value.trim().toUpperCase();
      const err = $("check-code-err");
      if (!q) {
        err.textContent = "Masukkan kode booking terlebih dahulu.";
        err.classList.remove("hidden");
        return;
      }
      let found = state.orders.find(
        (o) => (o.bookingCode || "").toUpperCase() === q || (o.id || "").toUpperCase() === q
      );
      if (!found) {
        const srv = await apiTry(`/api/orders/${encodeURIComponent(q)}`);
        if (srv && srv.id) found = srv;
      }
      if (!found) {
        err.textContent = "Kode booking tidak ditemukan di sesi ini.";
        err.classList.remove("hidden");
        return;
      }
      closeSheet();
      openOrderDetail(found);
    });
  }

  /* ---------- 6. Form Pencarian ---------- */
  function renderSearchForm() {
    const isLokal = state.search.category === "LOKAL";
    $("search-category-badge").textContent = isLokal ? "Kereta Lokal" : "Kereta Antar Kota";

    const isRound = state.search.tripType === "ROUNDTRIP";
    $("trip-oneway").classList.toggle("active", !isRound);
    $("trip-oneway").setAttribute("aria-pressed", String(!isRound));
    $("trip-round").classList.toggle("active", isRound);
    $("trip-round").setAttribute("aria-pressed", String(isRound));
    $("pp-note").classList.toggle("hidden", !isRound);

    const o = getStation(state.search.origin);
    const d = getStation(state.search.destination);
    $("val-origin-name").textContent = o.name;
    $("val-origin-code").textContent = o.code;
    $("val-destination-name").textContent = d.name;
    $("val-destination-code").textContent = d.code;
    $("val-date").textContent = formatDateShort(state.search.date);
    const infTxt = state.search.infants > 0 ? `, ${state.search.infants} bayi` : "";
    $("val-passengers").textContent = `${state.search.passengers} orang${infTxt}`;
    $("val-class").textContent = isLokal ? "Ekonomi" : state.search.seatClass;

    const baseDates = ["2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25"];
    const quickLabels = ["Hari ini", "Besok", "24 Des", "25 Des"];
    $("quick-date-row").innerHTML = baseDates
      .map((iso, i) => `<button type="button" class="quick-date-btn ${state.search.date === iso ? "active" : ""}" data-qdate="${iso}">${quickLabels[i]}</button>`)
      .join("");
    $("quick-date-row").querySelectorAll(".quick-date-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.search.date = b.dataset.qdate;
        saveLocal();
        renderSearchForm();
      });
    });

    const wrap = $("recent-searches-wrap");
    if (!state.recentSearches.length) {
      wrap.classList.add("hidden");
    } else {
      wrap.classList.remove("hidden");
      $("recent-searches-list").innerHTML = state.recentSearches
        .map(
          (r, i) => `
          <button type="button" class="recent-item" data-rec="${i}">
            <div>
              <strong>${esc(getStation(r.origin).name)} → ${esc(getStation(r.destination).name)}</strong>
              <span class="meta-text tabular">${formatDateShort(r.date)} · ${r.passengers} pnp · ${esc(r.seatClass)}</span>
            </div>
            <span class="row-arrow">${ICONS.chevronRight}</span>
          </button>`
        )
        .join("");
      $("recent-searches-list").querySelectorAll(".recent-item").forEach((b) => {
        b.addEventListener("click", () => {
          const r = state.recentSearches[Number(b.dataset.rec)];
          state.search = { ...state.search, ...r };
          saveLocal();
          showView("view-results");
        });
      });
    }
  }

  /* ---------- 7 & 8. Stasiun ---------- */
  function renderStationList(role) {
    const input = $(role === "origin" ? "search-origin-input" : "search-destination-input");
    const clearBtn = $(role === "origin" ? "clear-origin-input" : "clear-destination-input");
    const listEl = $(role === "origin" ? "list-origin" : "list-destination");
    const q = input.value.trim().toLowerCase();
    clearBtn.classList.toggle("hidden", !q);

    const filtered = state.stations.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        (s.city || "").toLowerCase().includes(q)
    );

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><strong>Stasiun tidak ditemukan</strong>Coba kata kunci kota atau kode lain.</div>`;
      return;
    }

    const activeCode = role === "origin" ? state.search.origin : state.search.destination;
    listEl.innerHTML = filtered
      .map(
        (s) => `
        <button type="button" class="station-row" data-code="${esc(s.code)}">
          <span class="station-code">${esc(s.code)}</span>
          <span class="station-meta">
            <strong>${esc(s.name)}</strong>
            <span>${esc(s.city || "Indonesia")}</span>
          </span>
          <span class="station-tag">${s.code === activeCode ? "Dipilih" : ""}</span>
        </button>`
      )
      .join("");

    listEl.querySelectorAll(".station-row").forEach((row) => {
      row.addEventListener("click", () => {
        const code = row.dataset.code;
        if (role === "origin") {
          if (code === state.search.destination) state.search.destination = state.search.origin;
          state.search.origin = code;
        } else {
          if (code === state.search.origin) state.search.origin = state.search.destination;
          state.search.destination = code;
        }
        saveLocal();
        showView("view-search");
      });
    });
  }

  /* ---------- 9. Kalender & Penumpang ---------- */
  function renderCalendarView() {
    const dt = parseISO(state.tempDate);
    state.calYear = dt.getFullYear();
    state.calMonth = dt.getMonth();
    drawCalendarGrid();
    syncPaxSteppers();
  }

  function drawCalendarGrid() {
    $("cal-month-label").textContent = `${MONTH_NAMES[state.calMonth]} ${state.calYear}`;
    $("cal-selected-label").textContent = formatDateDay(state.tempDate);

    const firstDay = new Date(state.calYear, state.calMonth, 1).getDay();
    const totalDays = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDay; i++) cells.push(`<span></span>`);
    for (let d = 1; d <= totalDays; d++) {
      const iso = `${state.calYear}-${String(state.calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dow = new Date(state.calYear, state.calMonth, d).getDay();
      const cls = ["cal-day", dow === 0 ? "weekend" : "", iso === state.tempDate ? "active" : ""].filter(Boolean).join(" ");
      cells.push(`<button type="button" class="${cls}" data-iso="${iso}">${d}</button>`);
    }
    const grid = $("cal-grid");
    grid.innerHTML = cells.join("");
    grid.querySelectorAll(".cal-day").forEach((b) => {
      b.addEventListener("click", () => {
        state.tempDate = b.dataset.iso;
        drawCalendarGrid();
      });
    });
  }

  function syncPaxSteppers() {
    if (state.tempInf > state.tempPax) state.tempInf = state.tempPax;
    $("pax-count").textContent = String(state.tempPax);
    $("inf-count").textContent = String(state.tempInf);
    $("pax-minus").disabled = state.tempPax <= 1;
    $("pax-plus").disabled = state.tempPax >= 4;
    $("inf-minus").disabled = state.tempInf <= 0;
    $("inf-plus").disabled = state.tempInf >= state.tempPax;
  }

  /* ---------- 10. Pilih Kelas ---------- */
  function renderClassOptions() {
    const names = state.search.category === "LOKAL" ? ["Ekonomi"] : ["Eksekutif", "Bisnis", "Ekonomi"];
    $("class-options").innerHTML = names
      .map((name) => {
        const meta = CLASS_META[name];
        const sel = state.tempClass === name;
        return `
        <button type="button" class="radio-card ${sel ? "selected" : ""}" data-cls="${name}">
          <span class="radio-ring" aria-hidden="true"></span>
          <span class="radio-body">
            <span class="radio-top">
              <strong>${name}</strong>
              <span class="radio-price tabular">~${formatRupiah(state.search.category === "LOKAL" ? 12000 : meta.est)}</span>
            </span>
            <span class="radio-desc">${esc(meta.desc)}</span>
            <span class="class-perks-line">${meta.perks.map((p) => `<span>${esc(p)}</span>`).join(" · ")}</span>
          </span>
        </button>`;
      })
      .join("");
    $("class-options").querySelectorAll(".radio-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tempClass = btn.dataset.cls;
        renderClassOptions();
      });
    });
  }

  /* ---------- 11. Hasil Pencarian ---------- */
  function getMatchingTrains() {
    const { category, origin, destination, filterClass, sort } = state.search;
    let list = state.trains.filter((t) => t.origin === origin && t.destination === destination);
    if (!list.length) {
      // Sediakan jadwal sintetis rapi agar semua kombinasi stasiun tetap bisa diuji di prototipe
      list = buildDynamicSchedules(origin, destination, category);
    }
    if (filterClass !== "ALL") {
      list = list.filter((t) => t.className === filterClass);
    }
    const sorted = [...list];
    if (sort === "cheapest") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "fastest") sorted.sort((a, b) => a.durationMin - b.durationMin);
    else sorted.sort((a, b) => a.depart.localeCompare(b.depart));
    return sorted;
  }

  function buildDynamicSchedules(origin, destination, category) {
    if (category === "LOKAL") {
      return [
        { id: `DYN-L1-${origin}-${destination}`, number: "410", name: "Commuter Line Lokal", category: "LOKAL", className: "Ekonomi", subClass: "L", origin, destination, depart: "06:45", arrive: "09:15", durationMin: 150, price: 12000, seatsLeft: 38, carLabel: "Lokal 1", perks: ["Tarif hemat", "AC kabin", "Boarding cepat"] },
        { id: `DYN-L2-${origin}-${destination}`, number: "416", name: "Commuter Line Ekonomi", category: "LOKAL", className: "Ekonomi", subClass: "L", origin, destination, depart: "14:20", arrive: "16:55", durationMin: 155, price: 15000, seatsLeft: 21, carLabel: "Lokal 2", perks: ["Tarif hemat", "AC kabin", "Jadwal siang"] }
      ];
    }
    return [
      { id: `DYN-E1-${origin}-${destination}`, number: "52", name: "Argo Nusantara", category: "ANTARKOTA", className: "Eksekutif", subClass: "AA", origin, destination, depart: "08:15", arrive: "14:45", durationMin: 390, price: 485000, seatsLeft: 16, carLabel: "Eksekutif 1", perks: ["Kursi reclining", "Stop kontak", "Selimut & bantal", "Restorasi"] },
      { id: `DYN-B1-${origin}-${destination}`, number: "148", name: "Fajar Utama", category: "ANTARKOTA", className: "Bisnis", subClass: "BA", origin, destination, depart: "12:30", arrive: "19:50", durationMin: 440, price: 325000, seatsLeft: 7, carLabel: "Bisnis 2", perks: ["AC dingin", "Stop kontak", "Bagasi luas", "Restorasi"] },
      { id: `DYN-K1-${origin}-${destination}`, number: "268", name: "Mataram Ekonomi", category: "ANTARKOTA", className: "Ekonomi", subClass: "CA", origin, destination, depart: "20:10", arrive: "04:05", durationMin: 475, price: 210000, seatsLeft: 28, carLabel: "Ekonomi New Gen 3", perks: ["Captain seat", "AC sentral", "Stop kontak"] }
    ];
  }

  function renderResults() {
    $("results-route-title").textContent = `${state.search.origin} → ${state.search.destination}`;
    $("results-subtitle").textContent = `${formatDateShort(state.search.date)} · ${state.search.passengers} pnp`;

    const strip = $("results-date-strip");
    strip.innerHTML = [-2, -1, 0, 1, 2, 3, 4]
      .map((off) => {
        const iso = addDays(state.search.date, off);
        const dt = parseISO(iso);
        return `
        <button type="button" class="date-chip ${off === 0 ? "active" : ""}" data-iso="${iso}" role="tab" aria-selected="${off === 0}">
          <span>${DAY_SHORT[dt.getDay()]}</span>
          <strong>${dt.getDate()} ${MONTH_SHORT[dt.getMonth()]}</strong>
        </button>`;
      })
      .join("");
    strip.querySelectorAll(".date-chip").forEach((c) => {
      c.addEventListener("click", () => {
        state.search.date = c.dataset.iso;
        saveLocal();
        renderResults();
      });
    });

    document.querySelectorAll("#results-sort .sort-tab").forEach((t) => {
      const act = t.dataset.sort === state.search.sort;
      t.classList.toggle("active", act);
      t.setAttribute("aria-selected", String(act));
    });

    const filterRow = $("results-class-filter");
    const pills = state.search.category === "LOKAL" ? ["ALL", "Ekonomi"] : ["ALL", "Ekonomi", "Bisnis", "Eksekutif"];
    filterRow.innerHTML = pills
      .map((p) => `<button type="button" class="filter-pill ${state.search.filterClass === p ? "active" : ""}" data-fcls="${p}">${p === "ALL" ? "Semua kelas" : p}</button>`)
      .join("");
    filterRow.querySelectorAll(".filter-pill").forEach((p) => {
      p.addEventListener("click", () => {
        state.search.filterClass = p.dataset.fcls;
        renderResults();
      });
    });

    const trains = getMatchingTrains();
    const listEl = $("results-list");
    if (!trains.length) {
      listEl.innerHTML = `<div class="empty-state"><strong>Tidak ada jadwal pada kelas ini</strong>Coba ubah filter kelas menjadi Semua kelas.</div>`;
      return;
    }

    listEl.innerHTML = trains
      .map((t) => {
        const low = t.seatsLeft <= 10;
        return `
        <button type="button" class="train-card" data-tid="${esc(t.id)}">
          <div class="train-card-head">
            <div>
              <strong>${esc(t.name)}</strong>
              <span class="meta-text"> (${esc(t.number)})</span>
            </div>
            <span class="train-card-class">${esc(t.className)} (${esc(t.subClass)})</span>
          </div>
          <div class="trip-times">
            <div class="trip-point">
              <strong>${esc(t.depart)}</strong>
              <span>${esc(t.origin)}</span>
            </div>
            <div class="trip-rail">
              <span class="trip-duration">${formatDuration(t.durationMin)}</span>
              <div class="trip-line"></div>
            </div>
            <div class="trip-point end">
              <strong>${esc(t.arrive)}</strong>
              <span>${esc(t.destination)}</span>
            </div>
          </div>
          <div class="train-card-foot">
            <span class="seat-left-note ${low ? "low" : ""}">${low ? `Sisa ${t.seatsLeft} kursi` : `Tersedia (${t.seatsLeft})`}</span>
            <div>
              <span class="train-price">${formatRupiah(t.price)}</span>
              <span class="meta-text">/org</span>
            </div>
          </div>
        </button>`;
      })
      .join("");

    listEl.querySelectorAll(".train-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedTrain = trains.find((x) => x.id === card.dataset.tid) || trains[0];
        state.detailTab = "trip";
        showView("view-detail");
      });
    });
  }

  /* ---------- 12. Detail Kereta ---------- */
  function renderDetail() {
    const t = state.selectedTrain || getMatchingTrains()[0];
    if (!t) return;
    state.selectedTrain = t;

    const o = getStation(t.origin);
    const d = getStation(t.destination);
    const subtotal = t.price * state.search.passengers;

    document.querySelectorAll("#detail-tabs .sort-tab").forEach((tab) => {
      const act = tab.dataset.tab === state.detailTab;
      tab.classList.toggle("active", act);
      tab.setAttribute("aria-selected", String(act));
    });

    let tabHtml = "";
    if (state.detailTab === "trip") {
      tabHtml = `
      <div class="detail-timeline">
        <div class="dt-time">${esc(t.depart)}</div>
        <div class="dt-rail"><span class="dt-dot"></span><span class="stem"></span></div>
        <div class="dt-info">
          <strong>${esc(o.name)} (${esc(o.code)})</strong>
          <span>${formatDateDay(state.search.date)}</span>
        </div>
        <div class="dt-duration">Durasi ${formatDuration(t.durationMin)} · Langsung</div>
        <div class="dt-time">${esc(t.arrive)}</div>
        <div class="dt-rail"><span class="dt-dot end"></span></div>
        <div class="dt-info">
          <strong>${esc(d.name)} (${esc(d.code)})</strong>
          <span>Peron keberangkatan diumumkan di stasiun</span>
        </div>
      </div>`;
    } else if (state.detailTab === "perks") {
      tabHtml = `
      <div class="perk-grid">
        ${t.perks.map((p) => `<div class="perk-item"><span class="perk-icon">${ICONS.award}</span><span>${esc(p)}</span></div>`).join("")}
      </div>`;
    } else {
      tabHtml = `
      <ul class="policy-list">
        <li>Wajib menunjukkan E-Ticket dan identitas asli (KTP/SIM/Paspor) saat pemeriksaan boarding.</li>
        <li>Boarding dibuka 60 menit sebelum waktu keberangkatan.</li>
        <li>Pembatalan dan ubah jadwal dikenakan ketentuan administrasi sesuai regulasi yang berlaku.</li>
        <li>Bayi di bawah 3 tahun tanpa kursi tidak dikenakan tarif tambahan.</li>
      </ul>`;
    }

    $("detail-content").innerHTML = `
      <div class="surface-card">
        <div class="detail-head-row">
          <div>
            <h4>${esc(t.name)} (${esc(t.number)})</h4>
            <div class="meta-text">${esc(t.carLabel)} · ${esc(t.className)} (${esc(t.subClass)})</div>
          </div>
          <span class="detail-badge">${formatDuration(t.durationMin)}</span>
        </div>
        <div class="hairline"></div>
        ${tabHtml}
      </div>`;

    $("detail-price-meta").textContent = `Subtotal (${state.search.passengers} orang)`;
    $("detail-price-total").textContent = formatRupiah(subtotal);
  }

  /* ---------- 13. Data Penumpang ---------- */
  function ensurePassengerDraft() {
    const count = state.search.passengers;
    while (state.passengerDraft.length < count) {
      state.passengerDraft.push({
        title: state.passengerDraft.length === 0 ? "Nona" : "Tuan",
        name: "",
        nik: "",
        phone: state.passengerDraft.length === 0 ? state.user.phone : "",
        email: state.passengerDraft.length === 0 ? state.user.email : ""
      });
    }
    state.passengerDraft = state.passengerDraft.slice(0, count);
  }

  function renderPassengerForms() {
    ensurePassengerDraft();
    $("passenger-forms").innerHTML = state.passengerDraft
      .map(
        (p, i) => `
        <div class="pax-form-card" data-pidx="${i}">
          <div class="pax-form-head">
            <strong>Penumpang ${i + 1}</strong>
            <span class="pax-type-pill">Dewasa / Anak</span>
          </div>
          <div class="title-row">
            ${["Tuan", "Nyonya", "Nona"]
              .map((t) => `<button type="button" class="title-pill ${p.title === t ? "active" : ""}" data-title="${t}">${t}</button>`)
              .join("")}
          </div>
          <div class="form-group">
            <label for="pax-name-${i}">Nama lengkap sesuai KTP</label>
            <input id="pax-name-${i}" type="text" placeholder="Masukkan nama lengkap" value="${esc(p.name)}" />
            <p id="pax-name-err-${i}" class="field-error hidden"></p>
          </div>
          <div class="form-group ${i === 0 ? "" : "no-mb"}">
            <label for="pax-nik-${i}">NIK (16 digit)</label>
            <input id="pax-nik-${i}" type="text" inputmode="numeric" maxlength="16" placeholder="3578xxxxxxxxxxxx" value="${esc(p.nik)}" />
            <p id="pax-nik-err-${i}" class="field-error hidden"></p>
          </div>
          ${
            i === 0
              ? `
            <div class="form-group">
              <label for="pax-phone-0">Nomor HP pemesan</label>
              <input id="pax-phone-0" type="tel" placeholder="081234567890" value="${esc(p.phone)}" />
            </div>
            <div class="form-group">
              <label for="pax-email-0">Email pengiriman E-Ticket</label>
              <input id="pax-email-0" type="email" placeholder="nama@email.com" value="${esc(p.email)}" />
            </div>
            <div class="toggle-row">
              <div class="toggle-copy">
                <strong>Notifikasi E-Ticket</strong>
                <span>Kirim pembaruan jadwal ke email &amp; WhatsApp</span>
              </div>
              <label class="switch">
                <input id="toggle-notify-eticket" type="checkbox" ${state.notifyEticket ? "checked" : ""} />
                <span class="switch-track"></span>
              </label>
            </div>`
              : ""
          }
        </div>`
      )
      .join("");

    document.querySelectorAll(".pax-form-card").forEach((card) => {
      const i = Number(card.dataset.pidx);
      card.querySelectorAll(".title-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.passengerDraft[i].title = btn.dataset.title;
          renderPassengerForms();
        });
      });
      card.querySelector(`#pax-name-${i}`).addEventListener("input", (e) => {
        state.passengerDraft[i].name = e.target.value;
      });
      card.querySelector(`#pax-nik-${i}`).addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16);
        state.passengerDraft[i].nik = e.target.value;
      });
    });

    $("pax-phone-0")?.addEventListener("input", (e) => (state.passengerDraft[0].phone = e.target.value));
    $("pax-email-0")?.addEventListener("input", (e) => (state.passengerDraft[0].email = e.target.value));
    $("toggle-notify-eticket")?.addEventListener("change", (e) => (state.notifyEticket = e.target.checked));

    const infBox = $("infant-note-box");
    if (state.search.infants > 0) {
      infBox.textContent = `Anda menambahkan ${state.search.infants} penumpang bayi (< 3 tahun) tanpa kursi terpisah. Data bayi diverifikasi saat boarding.`;
      infBox.classList.remove("hidden");
    } else {
      infBox.classList.add("hidden");
    }
  }

  function validatePassengers() {
    let ok = true;
    state.passengerDraft.forEach((p, i) => {
      const nErr = $(`pax-name-err-${i}`);
      const kErr = $(`pax-nik-err-${i}`);
      if (!p.name.trim() || p.name.trim().length < 3) {
        nErr.textContent = "Nama lengkap minimal 3 karakter.";
        nErr.classList.remove("hidden");
        ok = false;
      } else {
        nErr.classList.add("hidden");
      }
      if (!/^\d{16}$/.test(p.nik.trim())) {
        kErr.textContent = "NIK wajib berupa 16 digit angka.";
        kErr.classList.remove("hidden");
        ok = false;
      } else {
        kErr.classList.add("hidden");
      }
    });
    return ok;
  }

  /* ---------- 14. Pilih Kursi ---------- */
  function buildOccupiedSeats(train) {
    const taken = new Set();
    let seed = hashSeed(`${train.id}-${state.search.date}`);
    const cols = ["A", "B", "C", "D"];
    for (let r = 1; r <= 10; r++) {
      cols.forEach((c) => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        if (seed % 4 === 0) taken.add(`${r}${c}`);
      });
    }
    state.orders.forEach((o) => {
      if (o.train?.id === train.id && o.date === state.search.date && o.status !== "CANCELLED") {
        (o.seats || []).forEach((s) => taken.add(s));
      }
    });
    return Array.from(taken);
  }

  function renderSeatMap() {
    const t = state.selectedTrain;
    if (!t) return;
    if (!state.occupiedSeats.length) state.occupiedSeats = buildOccupiedSeats(t);
    state.selectedSeats = state.selectedSeats.slice(0, state.search.passengers);
    while (state.selectedSeats.length < state.search.passengers) state.selectedSeats.push(null);

    $("seat-car-label").textContent = `Gerbong ${t.carLabel}`;
    $("seat-subtitle").textContent = `${t.name} · ${t.origin} → ${t.destination} · ${formatDateShort(state.search.date)}`;

    const tabsEl = $("seat-pax-tabs");
    tabsEl.innerHTML = state.passengerDraft
      .map(
        (p, i) => `
        <button type="button" class="seat-pax-chip ${state.activeSeatPaxIdx === i ? "active" : ""}" data-spax="${i}" role="tab" aria-selected="${state.activeSeatPaxIdx === i}">
          <strong>P${i + 1} · ${esc(p.name || `Penumpang ${i + 1}`)}</strong>
          <span>${state.selectedSeats[i] ? `Kursi ${state.selectedSeats[i]}` : "Pilih kursi"}</span>
        </button>`
      )
      .join("");
    tabsEl.querySelectorAll(".seat-pax-chip").forEach((c) => {
      c.addEventListener("click", () => {
        state.activeSeatPaxIdx = Number(c.dataset.spax);
        renderSeatMap();
      });
    });

    const cols = ["A", "B", "C", "D"];
    const rowsHtml = [];
    for (let r = 1; r <= 10; r++) {
      const btn = (col) => {
        const code = `${r}${col}`;
        const isTaken = state.occupiedSeats.includes(code);
        const ownerIdx = state.selectedSeats.indexOf(code);
        let cls = "seat-btn";
        if (isTaken) cls += " taken";
        else if (ownerIdx === state.activeSeatPaxIdx) cls += " picked";
        else if (ownerIdx !== -1) cls += " picked-other";
        return `<button type="button" class="${cls}" data-seat="${code}" ${isTaken ? "disabled" : ""} aria-label="Kursi ${code}">${code}</button>`;
      };
      rowsHtml.push(`
        <div class="seat-row">
          ${btn("A")}${btn("B")}
          <span class="seat-row-num">${r}</span>
          ${btn("C")}${btn("D")}
        </div>`);
    }

    const grid = $("seat-grid");
    grid.innerHTML = rowsHtml.join("");
    grid.querySelectorAll(".seat-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const code = b.dataset.seat;
        const curOwner = state.selectedSeats.indexOf(code);
        if (curOwner === state.activeSeatPaxIdx) {
          state.selectedSeats[curOwner] = null;
        } else {
          if (curOwner !== -1) state.selectedSeats[curOwner] = null;
          state.selectedSeats[state.activeSeatPaxIdx] = code;
          const nextEmpty = state.selectedSeats.findIndex((s) => !s);
          if (nextEmpty !== -1) state.activeSeatPaxIdx = nextEmpty;
        }
        renderSeatMap();
      });
    });

    const filledCount = state.selectedSeats.filter(Boolean).length;
    $("seat-progress-meta").textContent = `Kursi (${filledCount}/${state.search.passengers})`;
    $("seat-selected-label").textContent = filledCount ? state.selectedSeats.filter(Boolean).join(", ") : "Belum dipilih";
  }

  /* ---------- 15 & 16. Ringkasan & Konfirmasi ---------- */
  function calcTotal() {
    const t = state.selectedTrain;
    if (!t) return 0;
    return t.price * state.search.passengers;
  }

  function renderBookingSummaryHtml() {
    const t = state.selectedTrain;
    const o = getStation(t.origin);
    const d = getStation(t.destination);
    const total = calcTotal();

    return `
      <div class="surface-card">
        <div class="detail-head-row">
          <div>
            <h4>${esc(t.name)} (${esc(t.number)})</h4>
            <div class="meta-text">${esc(t.carLabel)} · ${esc(t.className)} (${esc(t.subClass)})</div>
          </div>
          <span class="detail-badge">${formatDateShort(state.search.date)}</span>
        </div>
        <div class="trip-times">
          <div class="trip-point"><strong>${esc(t.depart)}</strong><span>${esc(o.code)}</span></div>
          <div class="trip-rail"><span class="trip-duration">${formatDuration(t.durationMin)}</span><div class="trip-line"></div></div>
          <div class="trip-point end"><strong>${esc(t.arrive)}</strong><span>${esc(d.code)}</span></div>
        </div>
        <div class="hairline"></div>
        <div class="meta-text">${esc(o.name)} menuju ${esc(d.name)}</div>
      </div>

      <div class="surface-card">
        <strong style="display:block;margin-bottom:6px;color:var(--navy);">Daftar penumpang &amp; kursi</strong>
        ${state.passengerDraft
          .map(
            (p, i) => `
          <div class="summary-pax-item">
            <div>
              <strong>${esc(p.title)}. ${esc(p.name)}</strong>
              <span class="meta-text tabular">NIK ${esc(p.nik)}</span>
            </div>
            <span class="seat-tag">${esc(state.selectedSeats[i] || "-")}</span>
          </div>`
          )
          .join("")}
        ${state.search.infants > 0 ? `<p class="meta-text" style="margin:10px 0 0;">+ ${state.search.infants} bayi (&lt; 3 tahun, tanpa kursi)</p>` : ""}
      </div>

      <div class="surface-card">
        <strong style="display:block;margin-bottom:10px;color:var(--navy);">Rincian biaya</strong>
        <div class="kv-row"><span>Tarif tiket (${state.search.passengers} × ${formatRupiah(t.price)})</span><strong class="tabular">${formatRupiah(total)}</strong></div>
        <div class="kv-row discount"><span>Biaya layanan aplikasi</span><strong>Gratis</strong></div>
        <div class="kv-row"><span>Notifikasi E-Ticket</span><strong>${state.notifyEticket ? "Aktif" : "Nonaktif"}</strong></div>
        <div class="hairline"></div>
        <div class="kv-row total"><span>Total bayar</span><strong class="tabular">${formatRupiah(total)}</strong></div>
      </div>`;
  }

  function renderSummary() {
    $("summary-card").innerHTML = renderBookingSummaryHtml();
    $("summary-total-bar").textContent = formatRupiah(calcTotal());
  }

  function renderConfirm() {
    $("confirm-card").innerHTML = renderBookingSummaryHtml();
    $("confirm-total-bar").textContent = formatRupiah(calcTotal());
    $("agree-err").classList.add("hidden");
  }

  function randomBookingCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  async function createPendingOrder() {
    const t = state.selectedTrain;
    const now = Date.now();
    const order = {
      id: `KAI-${toISO(new Date()).replace(/-/g, "").slice(2)}-${String(Math.floor(1000 + Math.random() * 9000))}`,
      bookingCode: randomBookingCode(),
      status: "PENDING",
      createdAt: now,
      expiresAt: now + 86400000,
      train: t,
      date: state.search.date,
      passengers: state.passengerDraft.map((p) => ({ ...p })),
      infants: state.search.infants,
      seats: [...state.selectedSeats],
      notifyEticket: state.notifyEticket,
      paymentMethod: "GoPay",
      total: calcTotal()
    };

    const srv = await apiTry("/api/orders", { method: "POST", body: JSON.stringify(order) });
    if (srv && srv.id) order.id = srv.id;

    state.orders.unshift(order);
    state.activeOrder = order;
    saveLocal();
    showView("view-payment");
  }

  /* ---------- 17 & 18. Pembayaran & Instruksi ---------- */
  function renderPaymentView() {
    const ord = state.activeOrder;
    if (!ord) return showView("view-orders");
    $("payment-total").textContent = formatRupiah(ord.total);

    const drawList = (arr, elId) => {
      $(elId).innerHTML = arr
        .map(
          (m) => `
        <button type="button" class="radio-card ${state.selectedPayment === m.id ? "selected" : ""}" data-pay="${m.id}">
          <span class="radio-ring" aria-hidden="true"></span>
          <span class="pay-logo ${m.cls}">${esc(m.short)}</span>
          <span class="radio-body">
            <strong style="display:block;color:var(--navy);">${esc(m.name)}</strong>
            <span class="radio-desc">${esc(m.desc)}</span>
          </span>
        </button>`
        )
        .join("");
      $(elId).querySelectorAll(".radio-card").forEach((b) => {
        b.addEventListener("click", () => {
          state.selectedPayment = b.dataset.pay;
          renderPaymentView();
        });
      });
    };

    drawList(PAYMENT_METHODS.ewallet, "payment-ewallet");
    drawList(PAYMENT_METHODS.bank, "payment-bank");

    const picker = $("va-bank-picker");
    if (state.selectedPayment === "va") {
      picker.classList.remove("hidden");
      picker.innerHTML = VA_BANKS.map(
        (b) => `<button type="button" class="va-bank-btn ${state.selectedVaBank === b.id ? "active" : ""}" data-bank="${b.id}">${b.id}</button>`
      ).join("");
      picker.querySelectorAll(".va-bank-btn").forEach((b) => {
        b.addEventListener("click", () => {
          state.selectedVaBank = b.dataset.bank;
          renderPaymentView();
        });
      });
    } else {
      picker.classList.add("hidden");
    }
  }

  function stopInstTimer() {
    clearInterval(state.instInterval);
    state.instInterval = null;
  }

  function renderInstructionView() {
    const ord = state.activeOrder;
    if (!ord) return showView("view-orders");

    const totalWin = 86400;
    const tick = () => {
      const rem = Math.max(0, Math.floor((ord.expiresAt - Date.now()) / 1000));
      state.instRemainSec = rem;
      const h = String(Math.floor(rem / 3600)).padStart(2, "0");
      const m = String(Math.floor((rem % 3600) / 60)).padStart(2, "0");
      const s = String(rem % 60).padStart(2, "0");
      $("inst-countdown").textContent = `${h}:${m}:${s}`;
      $("inst-progress-fill").style.transform = `scaleX(${Math.max(0, Math.min(1, rem / totalWin))})`;
      if (rem <= 0) stopInstTimer();
    };
    tick();
    stopInstTimer();
    state.instInterval = setInterval(tick, 1000);

    const bank = VA_BANKS.find((b) => b.id === state.selectedVaBank) || VA_BANKS[0];
    const vaNum = `${bank.prefix}0812345678`;
    const isQr = state.selectedPayment === "qris";
    const isVa = state.selectedPayment === "va";
    const methodLabel = isVa ? `Virtual Account ${bank.id}` : state.selectedPayment === "qris" ? "QRIS" : state.selectedPayment === "shopeepay" ? "ShopeePay" : "GoPay";
    ord.paymentMethod = methodLabel;

    $("instruction-card").innerHTML = `
      <div class="surface-card">
        <div class="kv-row"><span>Nomor pesanan</span><strong class="tabular">${esc(ord.id)}</strong></div>
        <div class="kv-row"><span>Metode pembayaran</span><strong>${esc(methodLabel)}</strong></div>
        <div class="hairline"></div>
        <div class="meta-text">Nominal pembayaran tepat</div>
        <div class="copy-box">
          <strong class="tabular">${formatRupiah(ord.total)}</strong>
          <button type="button" class="btn-soft" id="btn-copy-total">Salin nominal</button>
        </div>

        ${
          isQr
            ? `
          <div class="qris-box">
            <span class="meta-text">Pindai kode QRIS di bawah ini</span>
            ${generateQrSvg(`QRIS-${ord.id}-${ord.total}`, 168)}
            <span class="meta-text">Akses Pembayaran Simulasi KAI</span>
          </div>`
            : `
          <div class="meta-text">${isVa ? `Nomor Virtual Account ${esc(bank.id)}` : "Kode pembayaran / nomor tujuan"}</div>
          <div class="copy-box">
            <strong class="tabular">${esc(vaNum)}</strong>
            <button type="button" class="btn-soft" id="btn-copy-va">Salin nomor</button>
          </div>`
        }

        <strong style="display:block;font-size:var(--text-meta);color:var(--navy);margin-top:12px;">Langkah pembayaran</strong>
        <ol class="inst-steps">
          <li>Buka aplikasi ${isVa ? esc(bank.id) + " Mobile / m-Banking" : isQr ? "bank atau e-wallet pendukung QRIS" : esc(methodLabel)}.</li>
          <li>Pilih menu transfer ${isVa ? "Virtual Account" : isQr ? "Pindai QR" : "Bayar tagihan"}.</li>
          <li>Pastikan nama tagihan dan nominal tepat <strong>${formatRupiah(ord.total)}</strong>.</li>
          <li>Setelah selesai, tekan tombol <strong>Saya sudah bayar (simulasi)</strong> di bawah.</li>
        </ol>
      </div>`;

    $("btn-copy-total").addEventListener("click", () => {
      navigator.clipboard?.writeText(String(ord.total)).catch(() => {});
      showToast("Nominal pembayaran disalin");
    });
    $("btn-copy-va")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(vaNum).catch(() => {});
      showToast("Nomor pembayaran disalin");
    });
  }

  async function confirmOrderPaid() {
    const ord = state.activeOrder;
    if (!ord) return;
    ord.status = "PAID";
    ord.paidAt = Date.now();
    await apiTry(`/api/orders/${encodeURIComponent(ord.id)}/pay`, {
      method: "POST",
      body: JSON.stringify({ paymentMethod: ord.paymentMethod })
    });
    saveLocal();
    showView("view-success");
  }

  /* ---------- 19 & 20. Sukses & E-Ticket ---------- */
  function renderSuccessView() {
    const ord = state.activeOrder;
    if (!ord) return;
    $("success-order-id").textContent = ord.id;
    $("success-method").textContent = ord.paymentMethod || "GoPay";
    $("success-total").textContent = formatRupiah(ord.total);
  }

  function renderTicketView() {
    const ord = state.activeOrder || state.orders.find((o) => o.status === "PAID") || state.orders[0];
    if (!ord) {
      $("ticket-card").innerHTML = `<div class="empty-state">Belum ada E-Ticket aktif.</div>`;
      return;
    }
    const t = ord.train;
    const o = getStation(t.origin);
    const d = getStation(t.destination);
    $("ticket-card").innerHTML = `
      <div class="bp-head">
        <div class="bp-top">
          <span>E-Ticket Boarding Pass</span>
          <span class="bp-paid">Lunas</span>
        </div>
        <div class="bp-train">${esc(t.name)} (${esc(t.number)})</div>
        <div class="bp-class">${esc(t.carLabel)} · ${esc(t.className)} (${esc(t.subClass)})</div>
      </div>

      <div class="bp-body">
        <div class="bp-route">
          <div class="bp-st">
            <strong>${esc(o.code)}</strong>
            <span>${esc(o.name)}</span>
            <span class="tabular" style="font-weight:700;color:var(--navy);margin-top:2px;">${esc(t.depart)}</span>
          </div>
          <span class="meta-text tabular">${formatDuration(t.durationMin)}</span>
          <div class="bp-st end">
            <strong>${esc(d.code)}</strong>
            <span>${esc(d.name)}</span>
            <span class="tabular" style="font-weight:700;color:var(--navy);margin-top:2px;">${esc(t.arrive)}</span>
          </div>
        </div>
        <div class="kv-row"><span>Tanggal berangkat</span><strong class="tabular">${formatDateDay(ord.date)}</strong></div>
        <div class="kv-row"><span>Nomor pesanan</span><strong class="tabular">${esc(ord.id)}</strong></div>
      </div>

      <div class="bp-notch-row" aria-hidden="true"><span class="bp-dash"></span></div>

      <div class="bp-qr-wrap">
        <span class="meta-text">Kode booking</span>
        <div class="bp-code tabular">${esc(ord.bookingCode)}</div>
        ${generateQrSvg(`${ord.bookingCode}-${ord.id}`, 152)}
        <span class="meta-text">Pindai kode ini di gerbang boarding stasiun</span>

        <div class="bp-grid">
          ${(ord.passengers || [])
            .map(
              (p, i) => `
            <div class="bp-cell">
              <span>Penumpang ${i + 1}</span>
              <strong>${esc(p.name)}</strong>
            </div>
            <div class="bp-cell">
              <span>Kursi</span>
              <strong class="tabular">${esc((ord.seats || [])[i] || "-")} · ${esc(t.carLabel)}</strong>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  /* ---------- Orders & Account ---------- */
  function renderOrderCardHtml(ord) {
    const t = ord.train;
    const statusCls = ord.status === "PAID" ? "paid" : ord.status === "PENDING" ? "pending" : "cancelled";
    const statusTxt = ord.status === "PAID" ? "Lunas" : ord.status === "PENDING" ? "Menunggu bayar" : "Batal";
    return `
      <button type="button" class="order-card" data-oid="${esc(ord.id)}">
        <div class="order-head">
          <span class="order-code">${esc(ord.bookingCode)} · ${esc(ord.id)}</span>
          <span class="status-badge ${statusCls}">${statusTxt}</span>
        </div>
        <div class="order-route">${esc(t.origin)} → ${esc(t.destination)} · ${esc(t.name)}</div>
        <div class="meta-text tabular">${formatDateShort(ord.date)} · ${esc(t.depart)} · ${(ord.passengers || []).length} penumpang</div>
        <div class="order-foot">
          <span class="train-price">${formatRupiah(ord.total)}</span>
          <span class="train-cta-label">${ord.status === "PAID" ? "E-Ticket" : "Bayar sekarang"} ${ICONS.chevronRight}</span>
        </div>
      </button>`;
  }

  function openOrderDetail(ord) {
    state.activeOrder = ord;
    if (ord.status === "PAID") showView("view-ticket");
    else showView("view-payment");
  }

  function renderOrdersView() {
    document.querySelectorAll("#orders-filter .sort-tab").forEach((t) => {
      const act = t.dataset.filter === state.ordersFilter;
      t.classList.toggle("active", act);
      t.setAttribute("aria-selected", String(act));
    });

    const q = state.ordersQuery.trim().toLowerCase();
    const list = state.orders.filter((o) => {
      if (state.ordersFilter !== "ALL" && o.status !== state.ordersFilter) return false;
      if (!q) return true;
      return (
        (o.id || "").toLowerCase().includes(q) ||
        (o.bookingCode || "").toLowerCase().includes(q) ||
        (o.train?.name || "").toLowerCase().includes(q) ||
        (o.train?.origin || "").toLowerCase().includes(q) ||
        (o.train?.destination || "").toLowerCase().includes(q)
      );
    });

    const el = $("orders-list");
    if (!list.length) {
      el.innerHTML = `<div class="empty-state"><strong>Belum ada pesanan yang cocok</strong>Ubah filter atau mulai pemesanan tiket baru dari beranda.</div>`;
      return;
    }
    el.innerHTML = list.map(renderOrderCardHtml).join("");
    el.querySelectorAll(".order-card").forEach((card) => {
      card.addEventListener("click", () => {
        const found = state.orders.find((o) => o.id === card.dataset.oid);
        if (found) openOrderDetail(found);
      });
    });
  }

  function renderAccountView() {
    $("account-card").innerHTML = `
      <div class="account-hero-card">
        <div class="account-avatar">${esc(state.user.initials)}</div>
        <div class="account-info">
          <h3>${esc(state.user.name)}</h3>
          <p>${esc(state.user.email)}</p>
          <p class="tabular">${esc(state.user.phone)} · ${state.user.railpoin.toLocaleString("id-ID")} Railpoin</p>
        </div>
      </div>`;
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // Global back / nav / toast shortcuts
    document.querySelectorAll("[data-back]").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.back));
    });
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.nav));
    });
    document.querySelectorAll("[data-toast]").forEach((btn) => {
      btn.addEventListener("click", () => showToast(btn.dataset.toast));
    });

    // Sheet
    $("sheet-backdrop").addEventListener("click", closeSheet);
    $("sheet-close").addEventListener("click", closeSheet);

    // Onboarding
    $("btn-skip-onboard").addEventListener("click", () => {
      localStorage.setItem(ONBOARD_DONE_KEY, "1");
      showView("view-login");
    });
    $("btn-onboard-next").addEventListener("click", () => {
      if (state.onboardIndex < 2) setOnboardSlide(state.onboardIndex + 1);
      else {
        localStorage.setItem(ONBOARD_DONE_KEY, "1");
        showView("view-login");
      }
    });

    // Login
    $("btn-fill-login-demo").addEventListener("click", () => {
      $("login-identifier").value = DEMO_USER.phone;
      $("login-password").value = "123456";
      $("login-identifier-err").classList.add("hidden");
      $("login-password-err").classList.add("hidden");
    });
    $("btn-toggle-pw").addEventListener("click", () => {
      const inp = $("login-password");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      $("btn-toggle-pw").innerHTML = show ? ICONS.eyeOff : ICONS.eye;
    });
    $("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("login-identifier").value.trim();
      const pw = $("login-password").value.trim();
      let ok = true;
      if (!id) {
        $("login-identifier-err").textContent = "Email atau nomor HP wajib diisi.";
        $("login-identifier-err").classList.remove("hidden");
        ok = false;
      } else {
        $("login-identifier-err").classList.add("hidden");
      }
      if (pw.length < 4) {
        $("login-password-err").textContent = "Kata sandi minimal 4 karakter.";
        $("login-password-err").classList.remove("hidden");
        ok = false;
      } else {
        $("login-password-err").classList.add("hidden");
      }
      if (!ok) return;
      $("otp-target").textContent = id;
      showView("view-otp");
      generateOtp();
    });

    // OTP
    bindOtpInputs();
    document.querySelectorAll("#otp-channel-toggle .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.otpChannel = btn.dataset.channel;
        document.querySelectorAll("#otp-channel-toggle .seg-btn").forEach((b) => {
          const act = b === btn;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        showToast(`Kanal simulasi diganti ke ${state.otpChannel}`);
      });
    });
    $("btn-autofill-otp").addEventListener("click", () => {
      const inputs = getOtpInputs();
      state.otpCode.split("").forEach((d, i) => {
        if (inputs[i]) {
          inputs[i].value = d;
          inputs[i].classList.add("filled");
        }
      });
      $("otp-err").classList.add("hidden");
      inputs[5]?.focus();
    });
    $("btn-verify-otp").addEventListener("click", verifyOtp);
    $("btn-resend-otp").addEventListener("click", () => {
      generateOtp();
      showToast(`Kode OTP baru dikirim via ${state.otpChannel}`);
    });

    // Home
    $("btn-open-notif").addEventListener("click", () => {
      state.notifUnread = false;
      saveLocal();
      $("notif-dot").classList.add("hidden");
      openSheet(
        "Notifikasi",
        NOTIFICATIONS.map(
          (n) => `<div class="notif-item"><strong>${esc(n.title)}</strong><p>${esc(n.body)}</p><span class="meta-text">${esc(n.time)}</span></div>`
        ).join("")
      );
    });
    $("home-railpoin-btn").addEventListener("click", () => {
      openSheet(
        "Railpoin & Membership",
        `<div class="surface-card" style="box-shadow:none;background:var(--canvas);">
          <div class="kv-row"><span>Status keanggotaan</span><strong>${esc(state.user.tier)}</strong></div>
          <div class="kv-row"><span>Total poin aktif</span><strong class="tabular">${state.user.railpoin.toLocaleString("id-ID")} poin</strong></div>
          <div class="kv-row"><span>Setara potongan</span><strong class="tabular">Rp 24.500</strong></div>
        </div>
        <p class="body-muted">Poin otomatis bertambah setiap kali transaksi tiket berstatus lunas.</p>`
      );
    });
    $("btn-quick-search").addEventListener("click", () => showView("view-search"));
    $("btn-cat-antarkota").addEventListener("click", () => {
      state.search.category = "ANTARKOTA";
      state.search.filterClass = "ALL";
      showView("view-search");
    });
    $("btn-cat-lokal").addEventListener("click", () => {
      state.search.category = "LOKAL";
      state.search.seatClass = "Ekonomi";
      state.search.filterClass = "ALL";
      showView("view-search");
    });
    $("btn-svc-airport").addEventListener("click", () => {
      openSheet(
        "Kereta Bandara",
        `<p class="body-muted">Jadwal KAI Bandara tersedia setiap 30 menit untuk relasi Soekarno-Hatta dan YIA Yogyakarta. Mode prototipe ini memfokuskan pemesanan ke Antar Kota &amp; Lokal.</p>`
      );
    });
    $("btn-svc-check").addEventListener("click", openCheckBookingSheet);
    $("btn-svc-reschedule").addEventListener("click", () => {
      showView("view-orders");
      showToast("Pilih tiket lunas untuk melihat rincian perjalanan");
    });
    $("btn-svc-fare").addEventListener("click", () => {
      openSheet(
        "Estimasi Tarif Populer",
        POPULAR_ROUTES.map(
          (r) => `<div class="kv-row" style="padding:8px 0;border-bottom:1px solid var(--line);"><span>${esc(r.label)}</span><strong class="tabular">${esc(r.price)}</strong></div>`
        ).join("")
      );
    });

    // Search form
    $("trip-oneway").addEventListener("click", () => {
      state.search.tripType = "ONEWAY";
      renderSearchForm();
    });
    $("trip-round").addEventListener("click", () => {
      state.search.tripType = "ROUNDTRIP";
      renderSearchForm();
    });
    $("field-origin").addEventListener("click", () => showView("view-origin"));
    $("field-destination").addEventListener("click", () => showView("view-destination"));
    $("btn-swap-stations").addEventListener("click", () => {
      const btn = $("btn-swap-stations");
      btn.classList.toggle("rotated");
      [state.search.origin, state.search.destination] = [state.search.destination, state.search.origin];
      saveLocal();
      renderSearchForm();
    });
    $("field-date").addEventListener("click", () => {
      state.tempDate = state.search.date;
      state.tempPax = state.search.passengers;
      state.tempInf = state.search.infants;
      showView("view-date");
    });
    $("field-passengers-btn").addEventListener("click", () => {
      state.tempDate = state.search.date;
      state.tempPax = state.search.passengers;
      state.tempInf = state.search.infants;
      showView("view-date");
    });
    $("field-class").addEventListener("click", () => {
      state.tempClass = state.search.category === "LOKAL" ? "Ekonomi" : state.search.seatClass;
      showView("view-class");
    });
    $("btn-search-trains").addEventListener("click", () => {
      const rec = {
        category: state.search.category,
        origin: state.search.origin,
        destination: state.search.destination,
        date: state.search.date,
        passengers: state.search.passengers,
        seatClass: state.search.seatClass
      };
      state.recentSearches = [
        rec,
        ...state.recentSearches.filter(
          (x) => !(x.origin === rec.origin && x.destination === rec.destination && x.date === rec.date)
        )
      ].slice(0, 4);
      state.search.filterClass = "ALL";
      saveLocal();
      showView("view-results");
    });

    // Station inputs
    $("search-origin-input").addEventListener("input", () => renderStationList("origin"));
    $("clear-origin-input").addEventListener("click", () => {
      $("search-origin-input").value = "";
      renderStationList("origin");
    });
    $("search-destination-input").addEventListener("input", () => renderStationList("destination"));
    $("clear-destination-input").addEventListener("click", () => {
      $("search-destination-input").value = "";
      renderStationList("destination");
    });

    // Calendar & Pax
    $("cal-prev").addEventListener("click", () => {
      state.calMonth -= 1;
      if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
      drawCalendarGrid();
    });
    $("cal-next").addEventListener("click", () => {
      state.calMonth += 1;
      if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
      drawCalendarGrid();
    });
    $("pax-minus").addEventListener("click", () => { state.tempPax = Math.max(1, state.tempPax - 1); syncPaxSteppers(); });
    $("pax-plus").addEventListener("click", () => { state.tempPax = Math.min(4, state.tempPax + 1); syncPaxSteppers(); });
    $("inf-minus").addEventListener("click", () => { state.tempInf = Math.max(0, state.tempInf - 1); syncPaxSteppers(); });
    $("inf-plus").addEventListener("click", () => { state.tempInf = Math.min(state.tempPax, state.tempInf + 1); syncPaxSteppers(); });
    $("btn-confirm-date").addEventListener("click", () => {
      state.search.date = state.tempDate;
      state.search.passengers = state.tempPax;
      state.search.infants = state.tempInf;
      saveLocal();
      showView("view-search");
    });

    // Class
    $("btn-confirm-class").addEventListener("click", () => {
      state.search.seatClass = state.tempClass;
      saveLocal();
      showView("view-search");
    });

    // Results & Detail
    $("btn-edit-search").addEventListener("click", () => showView("view-search"));
    document.querySelectorAll("#results-sort .sort-tab").forEach((t) => {
      t.addEventListener("click", () => {
        state.search.sort = t.dataset.sort;
        renderResults();
      });
    });
    document.querySelectorAll("#detail-tabs .sort-tab").forEach((t) => {
      t.addEventListener("click", () => {
        state.detailTab = t.dataset.tab;
        renderDetail();
      });
    });
    $("btn-book-now").addEventListener("click", () => {
      state.selectedSeats = [];
      state.occupiedSeats = [];
      state.activeSeatPaxIdx = 0;
      ensurePassengerDraft();
      showView("view-passenger");
    });

    // Passenger
    $("btn-fill-account").addEventListener("click", () => {
      ensurePassengerDraft();
      state.passengerDraft[0] = {
        title: "Nona",
        name: state.user.name,
        nik: state.user.nik,
        phone: state.user.phone,
        email: state.user.email
      };
      if (state.passengerDraft.length > 1) {
        state.passengerDraft.slice(1).forEach((_, idx) => {
          const sp = state.user.savedPassengers[idx + 1];
          if (sp) state.passengerDraft[idx + 1] = { title: sp.title, name: sp.name, nik: sp.nik, phone: "", email: "" };
        });
      }
      renderPassengerForms();
      showToast("Data penumpang demo terisi");
    });
    $("btn-save-passenger").addEventListener("click", () => {
      if (!validatePassengers()) {
        showToast("Periksa kembali nama dan NIK penumpang");
        return;
      }
      showView("view-seats");
    });

    // Seats
    $("btn-confirm-seats").addEventListener("click", () => {
      if (state.selectedSeats.filter(Boolean).length < state.search.passengers) {
        showToast(`Pilih ${state.search.passengers} kursi untuk semua penumpang`);
        return;
      }
      showView("view-summary");
    });

    // Summary & Confirm
    $("btn-to-confirm").addEventListener("click", () => showView("view-confirm"));
    $("btn-create-order").addEventListener("click", () => {
      if (!$("agree-terms").checked) {
        $("agree-err").textContent = "Centang persetujuan syarat & ketentuan untuk melanjutkan.";
        $("agree-err").classList.remove("hidden");
        return;
      }
      $("agree-err").classList.add("hidden");
      createPendingOrder();
    });

    // Payment & Instruction
    $("btn-pay-now").addEventListener("click", () => showView("view-instruction"));
    $("btn-confirm-paid").addEventListener("click", confirmOrderPaid);

    // Success & Ticket
    $("btn-view-ticket").addEventListener("click", () => showView("view-ticket"));
    $("btn-success-home").addEventListener("click", () => showView("view-home"));
    $("btn-ticket-home").addEventListener("click", () => showView("view-home"));
    $("btn-print-ticket").addEventListener("click", () => window.print());

    // Orders filter & search
    $("orders-search-input").addEventListener("input", (e) => {
      state.ordersQuery = e.target.value;
      renderOrdersView();
    });
    document.querySelectorAll("#orders-filter .sort-tab").forEach((t) => {
      t.addEventListener("click", () => {
        state.ordersFilter = t.dataset.filter;
        renderOrdersView();
      });
    });

    // Account
    $("btn-acc-pax").addEventListener("click", () => {
      openSheet(
        "Penumpang tersimpan",
        state.user.savedPassengers
          .map(
            (p) => `
          <div class="summary-pax-item">
            <div>
              <strong>${esc(p.title)}. ${esc(p.name)}</strong>
              <span class="meta-text tabular">NIK ${esc(p.nik)} · ${esc(p.relation)}</span>
            </div>
          </div>`
          )
          .join("")
      );
    });
    $("btn-acc-check").addEventListener("click", openCheckBookingSheet);
    $("btn-acc-faq").addEventListener("click", () => {
      openSheet(
        "Pusat bantuan",
        `<details class="faq-item" open><summary>Apakah pembayaran ini menarik saldo asli?</summary><p>Tidak. Seluruh proses OTP, pembayaran, dan QRIS berjalan secara simulasi pada mode prototipe ini.</p></details>
        <details class="faq-item"><summary>Bagaimana jika lupa kode OTP?</summary><p>Gunakan tombol Isi otomatis pada layar verifikasi OTP atau tunggu 30 detik untuk mengirim ulang kode baru.</p></details>
        <details class="faq-item"><summary>Bisakah memesan lebih dari satu penumpang?</summary><p>Ya, pilih hingga 4 penumpang dewasa/anak beserta bayi pada menu Tanggal &amp; penumpang, lalu tentukan posisi kursi masing-masing di denah gerbong.</p></details>`
      );
    });
    $("btn-account-reset").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(RECENT_KEY);
      localStorage.removeItem(ONBOARD_DONE_KEY);
      location.reload();
    });
    $("btn-logout").addEventListener("click", () => {
      state.loggedIn = false;
      saveLocal();
      showView("view-login");
      showToast("Berhasil keluar dari akun");
    });
  }

  /* ---------- Init ---------- */
  async function init() {
    hydrateIcons();
    initOnboarding();
    loadLocal();
    bindEvents();
    await syncFromServer();

    setTimeout(() => {
      if (state.loggedIn) showView("view-home");
      else if (localStorage.getItem(ONBOARD_DONE_KEY) === "1") showView("view-login");
      else showView("view-onboarding");
    }, 1350);
  }

  init();
})();
