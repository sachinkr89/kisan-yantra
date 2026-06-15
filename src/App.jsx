import React, { useState, useEffect } from "react";

// ─── TRANSLATIONS ENGINE ──────────────────────────────────────────────────────
const T = {
  en: {
    appName: "KisanYantra", appSub: "Farming as a Service",
    nav: { home: "Home", marketplace: "Marketplace", pipeline: "Pipeline", dashboard: "Analytics", profile: "Profile", admin: "Admin Panel", logout: "Logout", login: "Login / Register" },
    hero: { badge: "India's #1 Agri-Machinery Marketplace", title1: "Farm smarter,", title2: "rent faster.", sub: "Enter your coordinates to find the nearest agricultural machinery. Transparent pricing, GPS logistics & real-time pipeline tracking.", cta1: "Find Machinery", cta2: "View Dashboard" },
    stats: ["Machines Listed", "States Covered", "Active Bookings", "Avg. Rating"],
    search: { title: "Search & Filter Engine", placeholder: "Search machinery or city...", latPlaceholder: "Your Latitude (e.g. 28.6139)", lngPlaceholder: "Your Longitude (e.g. 77.2090)", maxDist: "Max Distance", showing: "Showing", of: "of", machines: "machines", sort: "Sort: Default", sortPriceAsc: "Price: Low → High", sortPriceDesc: "Price: High → Low", sortRating: "Rating", availableOnly: "Available Only" },
    card: { perDay: "/day", bookNow: "Book Now", viewDetails: "Details", unavailable: "Unavailable", owner: "Owner", distance: "km away", hp: "HP", capacity: "Capacity", fuel: "Fuel" },
    booking: { title: "Book", steps: ["Details", "Schedule", "Review"], yourName: "Your Name", phone: "Phone Number", lat: "Your Latitude", lng: "Your Longitude", startDate: "Start Date", days: "Number of Days", notes: "Special Instructions", notesPlaceholder: "Any special requirements...", distanceInfo: "Distance from owner", estTransport: "Est. transport", start: "Start Date", end: "End Date", rental: "Rental Cost", transport: "Transport", total: "Total", next: "Next →", back: "← Back", review: "Review →", confirm: "Confirm Booking", close: "Close" },
    pipeline: { title: "Rental Pipeline", empty: "No bookings yet", emptyDesc: "Book a machine to see your pipeline!", by: "Booked by", stages: ["Pending", "Confirmed", "In Transit", "Active", "Completed"], distance: "Distance", transport: "Transport", duration: "Duration", coords: "Coordinates", cancel: "Cancel Booking", days: "days" },
    dashboard: { title: "Analytics Dashboard", cards: ["Total Bookings", "Active Rentals", "Total Revenue", "Available Machines"], byType: "Machinery by Type", byCity: "Bookings by City", noBookings: "No bookings yet", recentActivity: "Recent Activity" },
    profile: { title: "My Profile", editProfile: "Edit Profile", myBookings: "My Bookings", myListings: "My Listed Machines", addMachine: "List a Machine", farmSize: "Farm Size (acres)", state: "State", cropType: "Crop Type", experience: "Farming Experience", save: "Save Profile", listTitle: "List Your Machine", machineName: "Machine Name", machineType: "Machine Type", machineHP: "Horsepower", machinePrice: "Price per Day (₹)", machineCity: "City", machineDesc: "Description", submitListing: "Submit Listing", role: "I am a", farmer: "Farmer (Renter)", owner: "Machine Owner", both: "Both" },
    admin: { panelTitle: "System Administration Hub", tabs: ["Overview", "Bookings Matrix", "Inventory Manager", "User Registry"], tableHead: ["Item/User", "Details", "Status", "Actions"], actionApprove: "Confirm", actionTransit: "Dispatch", actionActivate: "Activate", actionComplete: "Complete", statsUsers: "Registered Users", statsRevenue: "Gross Revenue Generated" },
    auth: { loginTitle: "Welcome Back", registerTitle: "Create Account", email: "Email", password: "Password", confirmPassword: "Confirm Password", fullName: "Full Name", phone: "Phone Number", loginBtn: "Login", registerBtn: "Create Account", switchToRegister: "New here? Register", switchToLogin: "Already have account? Login", loginSuccess: "Logged in successfully!", registerSuccess: "Account created!", logoutSuccess: "Logged out." },
    toast: { booked: "Booking confirmed for", cancelled: "Booking cancelled.", listed: "Machine listed successfully!", profileSaved: "Profile saved!" },
    compare: { title: "Compare Machines", add: "Add to Compare", remove: "Remove", compareBtn: "Compare Selected", clear: "Clear", noSelect: "Select 2–3 machines to compare side-by-side." },
    footer: "KisanYantra · Farming as a Service · Built for India's Farmers"
  },
  hi: {
    appName: "किसानयंत्र", appSub: "खेती एक सेवा के रूप में",
    nav: { home: "होम", marketplace: "बाज़ार", pipeline: "पाइपलाइन", dashboard: "डैशबोर्ड", profile: "प्रोफ़ाइल", admin: "एडमिन पैनल", logout: "लॉगआउट", login: "लॉगिन / रजिस्टर" },
    hero: { badge: "भारत का #1 कृषि-यंत्र बाज़ार", title1: "स्मार्ट खेती,", title2: "आसान किराया।", sub: "अपने निर्देशांक डालें और नज़दीकी कृषि यंत्र किराए पर लें। पारदर्शी मूल्य, GPS लॉजिस्टिक्स और रियल-टाइम ट्रैकिंग।", cta1: "यंत्र खोजें", cta2: "डैशबोर्ड देखें" },
    stats: ["यंत्र सूचीबद्ध", "राज्य शामिल", "सक्रिय बुकिंग", "औसत रेटिंग"],
    search: { title: "खोज और फ़िल्टर", placeholder: "यंत्र या शहर खोजें...", latPlaceholder: "आपका अक्षांश (जैसे 28.6139)", lngPlaceholder: "आपका देशांतर (जैसे 77.2090)", maxDist: "अधिकतम दूरी", showing: "दिखाया जा रहा", of: "/", machines: "यंत्र", sort: "क्रमबद्ध करें", sortPriceAsc: "मूल्य: कम → अधिक", sortPriceDesc: "मूल्य: अधिक → कम", sortRating: "रेटिंग", availableOnly: "केवल उपलब्ध" },
    card: { perDay: "/दिन", bookNow: "अभी बुक करें", viewDetails: "विवरण", unavailable: "अनुपलब्ध", owner: "मालिक", distance: "किमी दूर", hp: "HP", capacity: "क्षमता", fuel: "ईंधन" },
    booking: { title: "बुक करें", steps: ["विवरण", "समय-सारणी", "समीक्षा"], yourName: "आपका नाम", phone: "फोन नंबर", lat: "आपका अक्षांश", lng: "आपका देशांतर", startDate: "प्रारंभ तिथि", days: "दिनों की संख्या", notes: "विशेष निर्देश", notesPlaceholder: "कोई विशेष आवश्यकता...", distanceInfo: "मालिक से दूरी", estTransport: "अनुमानित परिवहन", start: "प्रारंभ तिथि", end: "समाप्ति तिथि", rental: "किराया", transport: "परिवहन", total: "कुल", next: "आगे →", back: "← वापस", review: "समीक्षा करें →", confirm: "बुकिंग की पुष्टि करें", close: "बंद करें" },
    pipeline: { title: "किराया पाइपलाइन", empty: "अभी तक कोई बुकिंग नहीं", emptyDesc: "पाइपलाइन देखने के लिए यंत्र बुक करें!", by: "बुक किया", stages: ["लंबित", "पुष्टि", "पारगमन में", "सक्रिय", "पूर्ण"], distance: "दूरी", transport: "परिवहन", duration: "अवधि", coords: "निर्देशांक", cancel: "बुकिंग रद्द करें", days: "दिन" },
    dashboard: { title: "विश्लेषण डैशबोर्ड", cards: ["कुल बुकिंग", "सक्रिय किराए", "कुल राजस्व", "उपलब्ध यंत्र"], byType: "प्रकार अनुसार यंत्र", byCity: "शहर अनुसार बुकिंग", noBookings: "अभी तक कोई बुकिंग नहीं", recentActivity: "हालिया गतिविधि" },
    profile: { title: "मेरी प्रोफ़ाइल", editProfile: "प्रोफ़ाइल संपादित करें", myBookings: "मेरी बुकिंग", myListings: "मेरे यंत्र", addMachine: "यंत्र सूचीबद्ध करें", farmSize: "खेत का आकार (एकड़)", state: "राज्य", cropType: "फसल प्रकार", experience: "खेती का अनुभव", save: "प्रोफ़ाइल सहेजें", listTitle: "अपना यंत्र सूचीबद्ध करें", machineName: "यंत्र का नाम", machineType: "यंत्र प्रकार", machineHP: "अश्वशक्ति", machinePrice: "प्रति दिन मूल्य (₹)", machineCity: "शहर", machineDesc: "विवरण", submitListing: "सूचीबद्ध करें", role: "मैं हूँ", farmer: "किसान (किरायेदार)", owner: "यंत्र मालिक", both: "दोनों" },
    admin: { panelTitle: "प्रणाली प्रशासन हब", tabs: ["अवलोकन", "बुकिंग मैट्रिक्स", "इन्वेंट्री प्रबंधक", "उपयोगकर्ता रजिस्ट्री"], tableHead: ["वस्तु/उपयोगकर्ता", "विवरण", "स्थिति", "कार्रवाई"], actionApprove: "पुष्टि करें", actionTransit: "रवाना करें", actionActivate: "सक्रिय करें", actionComplete: "पूर्ण करें", statsUsers: "पंजीकृत उपयोगकर्ता", statsRevenue: "कुल सकल राजस्व" },
    auth: { loginTitle: "वापस स्वागत है", registerTitle: "खाता बनाएं", email: "ईमेल", password: "पासवर्ड", confirmPassword: "पासवर्ड की पुष्टि करें", fullName: "पूरा नाम", phone: "फोन नंबर", loginBtn: "लॉगिन", registerBtn: "खाता बनाएं", switchToRegister: "नए यहाँ? रजिस्टर करें", switchToLogin: "पहले से खाता है? लॉगिन करें", loginSuccess: "सफलतापूर्वक लॉगिन हुए!", registerSuccess: "खाता बना दिया गया!", logoutSuccess: "लॉगआउट हो गए।" },
    toast: { booked: "बुकिंग की पुष्टि हुई", cancelled: "बुकिंग रद्द हुई।", listed: "यंत्र सूचीबद्ध हुआ!", profileSaved: "प्रोफ़ाइल सहेजी गई!" },
    compare: { title: "यंत्र तुलना", add: "तुलना में जोड़ें", remove: "हटाएं", compareBtn: "चुने हुए की तुलना करें", clear: "साफ़ करें", noSelect: "साथ-साथ तुलना के लिए 2–3 यंत्र चुनें।" },
    footer: "किसानयंत्र · खेती एक सेवा के रूप में · भारत के किसानों के लिए"
  }
};

// ─── DATA SEEDING ────────────────────────────────────────────────────────────
const MACHINERY_BASE = [
  { id: 1, name: "John Deere Tractor 5075E", type: "Tractor", hp: 75, pricePerDay: 2800, owner: "Ramesh Kumar", ownerPhone: "98765-43210", location: { lat: 28.6139, lng: 77.2090, city: "Delhi" }, available: true, image: "🚜", rating: 4.8, reviews: 124, fuel: "Diesel", capacity: "2-4 acres/hr", description: "Heavy-duty tractor ideal for large field plowing, cultivation and transportation.", yearMade: 2021, insuranceCovered: true },
  { id: 2, name: "Mahindra Harvester 9500", type: "Harvester", hp: 105, pricePerDay: 5500, owner: "Suresh Patel", ownerPhone: "91234-56789", location: { lat: 22.3072, lng: 73.1812, city: "Vadodara" }, available: true, image: "🌾", rating: 4.6, reviews: 89, fuel: "Diesel", capacity: "3-5 acres/hr", description: "Efficient combine harvester for wheat, rice and soybean crops.", yearMade: 2022, insuranceCovered: true },
  { id: 3, name: "Punjab Agro Rotavator", type: "Rotavator", hp: 45, pricePerDay: 1200, owner: "Gurpreet Singh", ownerPhone: "97765-11223", location: { lat: 30.7333, lng: 76.7794, city: "Chandigarh" }, available: false, image: "⚙️", rating: 4.4, reviews: 56, fuel: "PTO Driven", capacity: "1-2 acres/hr", description: "Soil tilling and seed bed preparation equipment for all soil types.", yearMade: 2020, insuranceCovered: false },
  { id: 4, name: "PREET 987 Combine", type: "Harvester", hp: 90, pricePerDay: 4800, owner: "Amarjit Dhaliwal", ownerPhone: "99887-66554", location: { lat: 31.1471, lng: 75.3412, city: "Ludhiana" }, available: true, image: "🌾", rating: 4.9, reviews: 203, fuel: "Diesel", capacity: "4-6 acres/hr", description: "Premium combine harvester with GPS yield mapping and grain loss monitor.", yearMade: 2023, insuranceCovered: true },
  { id: 5, name: "DJI Agras T40 Drone", type: "Drone", hp: 0, pricePerDay: 3200, owner: "Tech Agro Solutions", ownerPhone: "90000-12345", location: { lat: 18.5204, lng: 73.8567, city: "Pune" }, available: true, image: "🛸", rating: 4.7, reviews: 67, fuel: "Electric", capacity: "40 acres/hr", description: "Agricultural drone for precision pesticide, fertilizer and seed spraying.", yearMade: 2023, insuranceCovered: true }
];

const USERS_BASE = [
  { id: 101, name: "Sachin Kumar", email: "sachin@kisanyantra.com", phone: "99999-88888", role: "admin", avatar: "S", joinedAt: "2026-01-10T10:00:00.000Z" },
  { id: 102, name: "Ramesh Kumar", email: "ramesh@gmail.com", phone: "98765-43210", role: "owner", avatar: "R", joinedAt: "2026-03-15T14:22:00.000Z" },
  { id: 103, name: "Amit Singh", email: "amit@gmail.com", phone: "94455-22331", role: "farmer", avatar: "A", joinedAt: "2026-05-20T08:11:00.000Z" }
];

const MACHINE_TYPES = ["All", "Tractor", "Harvester", "Rotavator", "Drone", "Pump", "Seeder"];
const STAGES = ["Pending", "Confirmed", "In Transit", "Active", "Completed"];
const STATUS_CLR = { Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20", Confirmed: "bg-blue-500/10 text-blue-400 border-blue-500/20", "In Transit": "bg-purple-500/10 text-purple-400 border-purple-500/20", Active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", Completed: "bg-slate-500/10 text-slate-400 border-slate-500/20", Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20" };

const haversine = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const toRad = x => x * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const fmtDate = d => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const todayStr = () => new Date().toISOString().split("T")[0];
const addDays = (d, n) => { const dt = new Date(d); dt.setDate(dt.getDate() + n); return dt.toISOString().split("T")[0]; };

export default function App() {
  // --- Global Persistence States ---
  const [lang, setLang] = useState("en");
  const t = T[lang];
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("ky_user")) || USERS_BASE[0]); // Seeding Admin Profile Default
  const [allMachines, setAllMachines] = useState(() => JSON.parse(localStorage.getItem("ky_machines")) || MACHINERY_BASE);
  const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem("ky_bookings")) || []);
  const [usersRegistry, setUsersRegistry] = useState(() => JSON.parse(localStorage.getItem("ky_users_list")) || USERS_BASE);

  // Filter Modules States
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [maxDist, setMaxDist] = useState(800);
  const [availOnly, setAvailOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  // Dialog State Core
  const [showAuth, setShowAuth] = useState(false);
  const [bookMachine, setBookMachine] = useState(null);
  const [viewMachine, setViewMachine] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [adminTab, setAdminTab] = useState("overview");
  const [toast, setToast] = useState(null);

  // Sync Data Layers
  useEffect(() => { localStorage.setItem("ky_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("ky_machines", JSON.stringify(allMachines)); }, [allMachines]);
  useEffect(() => { localStorage.setItem("ky_bookings", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem("ky_users_list", JSON.stringify(usersRegistry)); }, [usersRegistry]);

  const triggerToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAuth = (u, mode) => {
    setUser(u);
    if (!usersRegistry.some(x => x.email === u.email)) {
      setUsersRegistry([...usersRegistry, u]);
    }
    setShowAuth(false);
    triggerToast(mode === "login" ? t.auth.loginSuccess : t.auth.registerSuccess);
  };

  const logout = () => {
    setUser(null);
    setPage("home");
    triggerToast(t.auth.logoutSuccess);
  };

  const executePipelineShift = (id, nextStage) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        // Automatically sync machinery availabilities on Completed/Cancelled changes
        if (nextStage === "Completed" || nextStage === "Cancelled") {
          setAllMachines(m => m.map(mach => mach.id === b.machine.id ? { ...mach, available: true } : mach));
        }
        return { ...b, status: nextStage };
      }
      return b;
    }));
    triggerToast(`Pipeline state transformed to ${nextStage}`);
  };

  // Processing Filter Pipeline Matrices
  const filteredProducts = allMachines.filter(m => {
    if (typeFilter !== "All" && m.type !== typeFilter) return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.location.city.toLowerCase().includes(search.toLowerCase())) return false;
    if (availOnly && !m.available) return false;
    if (lat && lng) {
      const distance = haversine(parseFloat(lat), parseFloat(lng), m.location.lat, m.location.lng);
      if (distance > maxDist) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === "price_asc") return a.pricePerDay - b.pricePerDay;
    if (sortBy === "price_desc") return b.pricePerDay - a.pricePerDay;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const confirmBookingExecution = (bookingData) => {
    setBookings([bookingData, ...bookings]);
    setAllMachines(prev => prev.map(m => m.id === bookingData.machine.id ? { ...m, available: false } : m));
    setBookMachine(null);
    triggerToast(t.toast.booked);
    setPage("pipeline");
  };

  const totalPlatformRevenue = bookings.filter(b => b.status !== "Cancelled").reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* --- Notification Toast System --- */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-2xl border text-sm font-bold animate-slide-in flex items-center gap-2 ${
          toast.type === "error" ? "bg-rose-950/80 border-rose-500/30 text-rose-400" : "bg-emerald-950/80 border-emerald-500/30 text-emerald-400"
        }`}>
          ✨ {toast.msg}
        </div>
      )}

      {/* --- Adaptive Navigation Header --- */}
      <nav className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage("home")}>
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 flex items-center justify-center text-lg shadow-md shadow-emerald-500/20">🌾</div>
            <div>
              <span className="text-lg font-black tracking-wider bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">{t.appName}</span>
              <span className="text-[10px] block font-semibold text-slate-500 tracking-widest uppercase mt-0.5">{t.appSub}</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {[["home", t.nav.home], ["marketplace", t.nav.marketplace], ["pipeline", t.nav.pipeline], ["dashboard", t.nav.dashboard]].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setPage(k)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${page === k ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:text-slate-200"}`}
              >
                {label} {k === "pipeline" && bookings.length > 0 && `(${bookings.length})`}
              </button>
            ))}
            {user?.role === "admin" && (
              <button onClick={() => setPage("admin")} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${page === "admin" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" : "text-purple-400 hover:bg-purple-500/5"}`}>
                🛠️ {t.nav.admin}
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-lg">
              <button onClick={() => setLang("en")} className={`px-2.5 py-1 text-[10px] font-black rounded-md ${lang === "en" ? "bg-slate-800 text-white" : "text-slate-500"}`}>EN</button>
              <button onClick={() => setLang("hi")} className={`px-2.5 py-1 text-[10px] font-black rounded-md ${lang === "hi" ? "bg-slate-800 text-white" : "text-slate-500"}`}>हिं</button>
            </div>
            {user ? (
              <div className="flex items-center gap-3 border-l border-slate-800 pl-3">
                <div onClick={() => setPage("profile")} className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-sky-500 flex items-center justify-center font-black text-xs text-slate-950 cursor-pointer shadow-inner">
                  {user.avatar || "U"}
                </div>
                <button onClick={logout} className="text-xs font-bold text-slate-400 hover:text-rose-400 transition">↩</button>
              </div>
            ) : (
              <button onClick={() => setShowAuth(true)} className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl transition shadow-md shadow-emerald-900/30">
                {t.nav.login}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* --- Main Responsive Content Core --- */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* --- HOME VIEW --- */}
        {page === "home" && (
          <div className="space-y-12">
            <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/60 rounded-3xl p-8 lg:p-12 shadow-2xl">
              <div className="absolute top-[-20px] right-[-20px] text-[180px] opacity-5 select-none pointer-events-none">🚜</div>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full mb-4">✨ {t.hero.badge}</span>
              <h1 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 bg-clip-text text-transparent">{t.hero.title1}</span><br />
                {t.hero.title2}
              </h1>
              <p className="mt-4 text-slate-400 max-w-xl text-sm lg:text-base leading-relaxed">{t.hero.sub}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button onClick={() => setPage("marketplace")} className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-bold rounded-xl text-sm transition shadow-lg shadow-emerald-900/40">{t.hero.cta1}</button>
                <button onClick={() => setPage("dashboard")} className="px-6 py-3 border border-slate-800 hover:bg-slate-900/50 rounded-xl text-sm font-bold text-slate-300 transition">{t.hero.cta2}</button>
              </div>
            </div>

            {/* Micro Stats Segment */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[[allMachines.length + "+", t.stats[0], "text-emerald-400"], ["12+", t.stats[1], "text-sky-400"], [bookings.length, t.stats[2], "text-amber-400"], ["4.8 ★", t.stats[3], "text-purple-400"]].map(([val, lbl, clr]) => (
                <div key={lbl} className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl text-center shadow-sm">
                  <span className={`text-2xl lg:text-3xl font-black ${clr} block`}>{val}</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mt-2">{lbl}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- MARKETPLACE VIEW WITH ADVANCED DISTANCE ROUTING --- */}
        {page === "marketplace" && (
          <div className="space-y-8">
            <div className="bg-slate-900/70 border border-slate-900 p-6 rounded-2xl space-y-4 shadow-xl">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">🔍 {t.search.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input type="text" placeholder={t.search.placeholder} value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition" />
                <input type="number" placeholder={t.search.latPlaceholder} value={lat} onChange={e => setLat(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition" />
                <input type="number" placeholder={t.search.lngPlaceholder} value={lng} onChange={e => setLng(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition" />
              </div>

              {lat && lng && (
                <div className="pt-2 animate-fade-in">
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
                    <span>{t.search.maxDist}:</span>
                    <span className="text-emerald-400">{maxDist} km</span>
                  </div>
                  <input type="range" min={100} max={2000} step={50} value={maxDist} onChange={e => setMaxDist(+e.target.value)} className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex gap-1 overflow-x-auto pb-1 md:pb-0">
                  {MACHINE_TYPES.map(type => (
                    <button key={type} onClick={() => setTypeFilter(type)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${typeFilter === type ? "bg-emerald-500 text-slate-950" : "bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-900"}`}>{type}</button>
                  ))}
                </div>
                <div className="flex-1 md:w-auto flex justify-end gap-2">
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-slate-950 border border-slate-800 text-xs font-bold rounded-xl px-3 py-2 outline-none focus:border-emerald-500">
                    <option value="default">{t.search.sort}</option>
                    <option value="price_asc">{t.search.sortPriceAsc}</option>
                    <option value="price_desc">{t.search.sortPriceDesc}</option>
                    <option value="rating">{t.search.sortRating}</option>
                  </select>
                  <label className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl text-xs font-bold text-slate-400 cursor-pointer select-none">
                    <input type="checkbox" checked={availOnly} onChange={e => setAvailOnly(e.target.checked)} className="accent-emerald-500" />
                    {t.search.availableOnly}
                  </label>
                </div>
              </div>

              {/* Dynamic Compare Trigger Button */}
              {compareList.length > 0 && (
                <div className="pt-4 border-t border-slate-800/60 flex justify-between items-center">
                  <span className="text-xs text-slate-400 font-medium">Selected <strong className="text-sky-400">{compareList.length}/3</strong> items for alignment analysis.</span>
                  <button onClick={() => setShowCompare(!showCompare)} className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold text-xs rounded-xl transition shadow-md">
                    ⚖️ {t.compare.compareBtn} {showCompare ? "▲" : "▼"}
                  </button>
                </div>
              )}
            </div>

            {/* --- Side-by-Side Advanced Matrix Compare Screen --- */}
            {showCompare && compareList.length >= 2 && (
              <div className="bg-slate-900 border border-sky-500/20 p-6 rounded-2xl shadow-xl animate-fade-in space-y-4">
                <h3 className="text-sm font-bold text-sky-400 tracking-wider uppercase">⚖️ {t.compare.title}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="p-3 text-slate-500 font-bold">Metrics</th>
                        {allMachines.filter(m => compareList.includes(m.id)).map(m => (
                          <th key={m.id} className="p-3 font-black text-slate-200">{m.image} {m.name.split(" ")[0]}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {[["Type", m => m.type], ["Pricing", m => `₹${m.pricePerDay}/day`], ["Power Spec", m => m.hp ? `${m.hp} HP` : "N/A"], ["Capacity / Vol", m => m.capacity], ["Rating Score", m => `⭐ ${m.rating}`]].map(([label, resolve]) => (
                        <tr key={label} className="hover:bg-slate-950/40">
                          <td className="p-3 text-slate-400 font-semibold">{label}</td>
                          {allMachines.filter(m => compareList.includes(m.id)).map(m => (
                            <td key={m.id} className="p-3 font-medium text-slate-300">{resolve(m)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Product Rendering Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(m => {
                const isCompared = compareList.includes(m.id);
                const distanceCalculated = lat && lng ? haversine(parseFloat(lat), parseFloat(lng), m.location.lat, m.location.lng).toFixed(1) : null;
                return (
                  <div key={m.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition flex flex-col justify-between group">
                    <div className="p-5 bg-slate-950 relative flex items-center justify-center h-40">
                      <span className="text-6xl group-hover:scale-110 transition duration-300 select-none">{m.image}</span>
                      <span className="absolute top-4 right-4 text-[10px] uppercase tracking-widest font-extrabold bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">{m.type}</span>
                      <span className={`absolute top-4 left-4 text-[10px] px-2 py-0.5 rounded border font-bold ${m.available ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"}`}>
                        {m.available ? "✓ Active" : "✗ Rented"}
                      </span>
                    </div>
                    <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-base text-slate-100">{m.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">📍 {m.location.city} {distanceCalculated && `(🗺️ ${distanceCalculated} ${t.card.distance})`}</p>
                        <div className="flex gap-4 text-xs font-mono text-slate-400 mt-3 bg-slate-950 p-2.5 rounded-xl border border-slate-900/60">
                          <div><span className="text-slate-600 block text-[9px] uppercase font-bold">{t.card.hp}</span>{m.hp || "Drone/Pump"}</div>
                          <div className="border-l border-slate-800 pl-4"><span className="text-slate-600 block text-[9px] uppercase font-bold">{t.card.fuel}</span>{m.fuel}</div>
                          <div className="border-l border-slate-800 pl-4"><span className="text-slate-600 block text-[9px] uppercase font-bold">{t.card.capacity}</span>{m.capacity}</div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                        <div>
                          <span className="text-xl font-black text-emerald-400">₹{m.pricePerDay}</span>
                          <span className="text-[10px] text-slate-500 block font-bold">{t.card.perDay}</span>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => setCompareList(prev => isCompared ? prev.filter(id => id !== m.id) : prev.length < 3 ? [...prev, m.id] : prev)} className={`p-2 rounded-xl border text-xs font-bold transition ${isCompared ? "bg-sky-500/20 border-sky-500 text-sky-400" : "bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900"}`}>⚖️</button>
                          <button onClick={() => setBookMachine(m)} disabled={!m.available} className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 hover:from-emerald-600 text-xs font-black rounded-xl disabled:opacity-30 shadow-md">
                            {m.available ? t.card.bookNow : t.card.unavailable}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --- DYNAMIC PIPELINE VIEW --- */}
        {page === "pipeline" && (
          <div className="space-y-6">
            <h2 className="text-lg font-black tracking-wider uppercase border-b border-slate-800 pb-2">📦 {t.pipeline.title}</h2>
            {bookings.length === 0 ? (
              <div className="text-center py-16 text-slate-500 font-medium border border-dashed border-slate-800 rounded-2xl">{t.pipeline.emptyDesc}</div>
            ) : (
              bookings.map(b => {
                const currentStageIndex = STAGES.indexOf(b.status);
                return (
                  <div key={b.id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-500">ID: #{b.id}</span>
                        <h4 className="text-base font-black text-slate-100">{b.machine.image} {b.machine.name}</h4>
                        <p className="text-xs text-slate-400">{t.pipeline.by}: {b.name} ({b.phone})</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2.5 py-1 text-[10px] uppercase font-black tracking-wider rounded border ${STATUS_CLR[b.status]}`}>{b.status}</span>
                        <span className="block text-lg font-black text-emerald-400 mt-2">₹{b.total}</span>
                      </div>
                    </div>

                    {/* Step Visualizer */}
                    {b.status !== "Cancelled" && (
                      <div className="grid grid-cols-5 gap-2 pt-2 overflow-x-auto">
                        {STAGES.map((stg, idx) => (
                          <div key={stg} className={`p-2.5 border rounded-xl text-center min-w-[90px] transition ${idx <= currentStageIndex ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" : "bg-slate-950 border-slate-950 text-slate-600"}`}>
                            <span className="text-xs font-bold block">{t.pipeline.stages[idx]}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 text-xs pt-2">
                      <span className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-900">⏱️ {b.days} {t.pipeline.days}</span>
                      <span className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-900">🚛 Cost: ₹{b.transport}</span>
                      {b.dist && <span className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-900">📍 Dist: {b.dist} km</span>}
                    </div>

                    {b.status !== "Cancelled" && b.status !== "Completed" && (
                      <button onClick={() => executePipelineShift(b.id, "Cancelled")} className="px-4 py-1.5 bg-rose-950 text-rose-400 border border-rose-900/40 hover:bg-rose-900/30 text-xs font-bold rounded-lg transition">
                        ✕ {t.pipeline.cancel}
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* --- ANALYTICS DASHBOARD VIEW --- */}
        {page === "dashboard" && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-lg font-black tracking-wider border-b border-slate-800 pb-2">📊 {t.dashboard.title}</h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[[bookings.length, t.dashboard.cards[0], "text-emerald-400"], [bookings.filter(b => b.status === "Active").length, t.dashboard.cards[1], "text-sky-400"], [`₹${totalPlatformRevenue}`, t.dashboard.cards[2], "text-amber-400"], [allMachines.filter(m => m.available).length, t.dashboard.cards[3], "text-purple-400"]].map(([val, lbl, clr]) => (
                <div key={lbl} className="bg-slate-900 border border-slate-800/60 p-5 rounded-2xl shadow-md">
                  <span className={`text-2xl font-black ${clr}`}>{val}</span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest block mt-1">{lbl}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider mb-4">🚜 {t.dashboard.byType}</h4>
                {MACHINE_TYPES.filter(x => x !== "All").map(type => {
                  const totalCount = allMachines.filter(m => m.type === type).length;
                  return (
                    <div key={type} className="mb-3 text-xs">
                      <div className="flex justify-between font-bold text-slate-300 mb-1"><span>{type}</span><span>{totalCount} Units</span></div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-500 to-sky-500" style={{ width: `${(totalCount / (allMachines.length || 1)) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider mb-4">📍 {t.dashboard.byCity}</h4>
                  {bookings.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-4">{t.dashboard.noBookings}</p>
                  ) : (
                    <div className="space-y-2.5 max-h-48 overflow-y-auto font-mono text-xs text-slate-300">
                      {Array.from(new Set(bookings.map(b => b.machine.location.city))).map(cty => (
                        <div key={cty} className="flex justify-between border-b border-slate-950 pb-1.5">
                          <span>📍 {cty}</span>
                          <span className="font-bold text-amber-400">({bookings.filter(b => b.machine.location.city === cty).length} Bookings)</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- ENTERPRISE ADMIN CONTROL HUB PANEL --- */}
        {page === "admin" && user?.role === "admin" && (
          <div className="space-y-6 bg-slate-900 border border-purple-500/20 p-6 rounded-3xl shadow-2xl animate-fade-in">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-800 pb-4 gap-4">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-purple-400">Root System Controller</span>
                <h2 className="text-xl font-black text-slate-100 mt-0.5">⚙️ {t.admin.panelTitle}</h2>
              </div>
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
                {["overview", "bookings", "inventory", "registry"].map(adm => (
                  <button key={adm} onClick={() => setAdminTab(adm)} className={`px-4 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider transition whitespace-nowrap ${adminTab === adm ? "bg-purple-600 text-white shadow-md shadow-purple-950" : "text-slate-500 hover:text-slate-300"}`}>
                    {adm}
                  </button>
                ))}
              </div>
            </div>

            {/* Admin Overview Panel Tab */}
            {adminTab === "overview" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.admin.statsUsers}</span>
                  <p className="text-3xl font-black text-purple-400 mt-2">{usersRegistry.length}</p>
                </div>
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.admin.statsRevenue}</span>
                  <p className="text-3xl font-black text-emerald-400 mt-2">₹{totalPlatformRevenue.toLocaleString()}</p>
                </div>
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Fleet Deployment</span>
                  <p className="text-3xl font-black text-sky-400 mt-2">{allMachines.filter(m => !m.available).length} / {allMachines.length}</p>
                </div>
              </div>
            )}

            {/* Admin Pipeline Manual Override Tracking Matrix */}
            {adminTab === "bookings" && (
              <div className="overflow-x-auto bg-slate-950 border border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="p-3">Order Specs</th>
                      <th className="p-3">Client Parameters</th>
                      <th className="p-3">Flow Status</th>
                      <th className="p-3 text-right">System Matrix Shift Override</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 font-mono text-slate-300">
                    {bookings.map(b => (
                      <tr key={b.id} className="hover:bg-slate-900/30">
                        <td className="p-3 font-bold text-slate-100">{b.machine.image} {b.machine.name}</td>
                        <td className="p-3">{b.name} ({b.phone})</td>
                        <td className="p-3"><span className={`px-2 py-0.5 rounded text-[10px] font-black ${STATUS_CLR[b.status]}`}>{b.status}</span></td>
                        <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                          {b.status === "Pending" && <button onClick={() => executePipelineShift(b.id, "Confirmed")} className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-slate-950 font-black rounded text-[10px] uppercase">{t.admin.actionApprove}</button>}
                          {b.status === "Confirmed" && <button onClick={() => executePipelineShift(b.id, "In Transit")} className="px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white font-black rounded text-[10px] uppercase">{t.admin.actionTransit}</button>}
                          {b.status === "In Transit" && <button onClick={() => executePipelineShift(b.id, "Active")} className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-black rounded text-[10px] uppercase">{t.admin.actionActivate}</button>}
                          {b.status === "Active" && <button onClick={() => executePipelineShift(b.id, "Completed")} className="px-2 py-1 bg-slate-600 hover:bg-slate-700 text-white font-black rounded text-[10px] uppercase">{t.admin.actionComplete}</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Fleet Inventory Management Tab */}
            {adminTab === "inventory" && (
              <div className="overflow-x-auto bg-slate-950 border border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="p-3">Asset</th>
                      <th className="p-3">Owner Network</th>
                      <th className="p-3">Rental Core Matrix</th>
                      <th className="p-3 text-right">Operational Toggle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 text-slate-300">
                    {allMachines.map(m => (
                      <tr key={m.id} className="hover:bg-slate-900/30 font-mono">
                        <td className="p-3 font-bold text-slate-100">{m.image} {m.name}</td>
                        <td className="p-3 text-xs">{m.owner}</td>
                        <td className="p-3 text-emerald-400 font-bold">₹{m.pricePerDay}/day</td>
                        <td className="p-3 text-right">
                          <button onClick={() => setAllMachines(prev => prev.map(x => x.id === m.id ? { ...x, available: !x.available } : x))} className={`px-2 py-1 rounded text-[10px] font-black uppercase ${m.available ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"}`}>
                            {m.available ? "Set Rented" : "Set Active"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Users Registry Directory */}
            {adminTab === "registry" && (
              <div className="overflow-x-auto bg-slate-950 border border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="p-3">System Identity Profile</th>
                      <th className="p-3">Contact Endpoint</th>
                      <th className="p-3">Assigned Infrastructure Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 text-slate-300 font-mono">
                    {usersRegistry.map(u => (
                      <tr key={u.id} className="hover:bg-slate-900/30">
                        <td className="p-3 font-bold text-slate-100">{u.name}</td>
                        <td className="p-3">{u.email}</td>
                        <td className="p-3"><span className="text-[10px] uppercase font-black tracking-widest text-purple-400">[{u.role}]</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* --- DYNAMIC MULTI-STEP RENTAL PROCESSOR WIZARD --- */}
        {bookMachine && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl animate-scale-up space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-200">🛠️ {t.booking.title}: {bookMachine.name}</h3>
                <button onClick={() => setBookMachine(null)} className="text-slate-500 hover:text-slate-300">✕</button>
              </div>

              {/* Steps Component Wizard UI */}
              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-900/60">
                <div>
                  <label className="block text-[9px] uppercase tracking-widest font-bold text-slate-500 mb-1">Target Execution Date</label>
                  <input type="date" min={todayStr()} defaultValue={todayStr()} id="bk_date" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-200" />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-widest font-bold text-slate-500 mb-1">Temporal Duration Matrix</label>
                  <select id="bk_days" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-200">
                    {[1, 3, 5, 7, 14, 30].map(d => <option key={d} value={d}>{d} Days</option>)}
                  </select>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl text-xs space-y-2">
                <div className="flex justify-between"><span>Base Rate:</span><span className="font-mono text-emerald-400 font-bold">₹{bookMachine.pricePerDay}/day</span></div>
                <div className="flex justify-between border-t border-slate-900 pt-2 font-black text-slate-200"><span>Estimated Cost Architecture:</span><span>Upfront Logistical Clearing</span></div>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setBookMachine(null)} className="w-1/2 border border-slate-800 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-950">{t.booking.close}</button>
                <button 
                  onClick={() => {
                    const daysVal = parseInt(document.getElementById("bk_days").value);
                    const dateVal = document.getElementById("bk_date").value;
                    confirmBookingExecution({
                      id: Date.now(),
                      name: user?.name || "Renter Client",
                      phone: user?.phone || "99999-99999",
                      startDate: dateVal,
                      endDate: addDays(dateVal, daysVal),
                      days: daysVal,
                      total: daysVal * bookMachine.pricePerDay,
                      transport: 450,
                      machine: bookMachine,
                      status: "Pending"
                    });
                  }}
                  className="w-1/2 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 py-2.5 rounded-xl text-xs font-black shadow-lg"
                >
                  {t.booking.confirm}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- CONVENTIONAL PROFILE FALLBACK SEGMENT --- */}
        {page === "profile" && (
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md mx-auto space-y-4">
            <h3 className="text-base font-black border-b border-slate-800 pb-2">👤 {t.profile.title}</h3>
            <div className="space-y-2 font-mono text-xs">
              <p><span className="text-slate-500">Identity:</span> {user?.name}</p>
              <p><span className="text-slate-500">Email Config:</span> {user?.email}</p>
              <p><span className="text-slate-500">Security Scope:</span> <span className="text-purple-400 font-bold">[{user?.role}]</span></p>
            </div>
          </div>
        )}

      </main>

      {/* --- Footer Signature --- */}
      <footer className="border-t border-slate-900/80 py-6 text-center text-[11px] text-slate-600 tracking-wider font-medium">
        {t.footer}
      </footer>
    </div>
  );
}
