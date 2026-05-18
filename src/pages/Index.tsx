import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/bbbc7adc-789f-48a7-a7f2-2b3f837f1873/files/13b02b26-ccdd-4ea7-9d63-a580e893763e.jpg";
const SEDAN_IMG = "https://cdn.ezst.app/projects/bbbc7adc-789f-48a7-a7f2-2b3f837f1873/files/0e96aaed-5032-4470-b334-92604fedef23.jpg";
const SUV_IMG = "https://cdn.ezst.app/projects/bbbc7adc-789f-48a7-a7f2-2b3f837f1873/files/d892beff-f076-4e90-96be-7c05607c92b9.jpg";

const cars = [
  {
    id: 1,
    name: "Aston Executive S",
    type: "Sedan",
    year: 2024,
    price: 58900,
    mileage: 0,
    engine: "3.0L V6 Turbo",
    power: "380 hp",
    transmission: "8-speed Auto",
    fuel: "Gasoline",
    color: "Midnight Silver",
    img: SEDAN_IMG,
    badge: "New",
  },
  {
    id: 2,
    name: "Summit Apex X7",
    type: "SUV",
    year: 2024,
    price: 74500,
    mileage: 0,
    engine: "4.4L V8 Twin Turbo",
    power: "530 hp",
    transmission: "8-speed Auto",
    fuel: "Gasoline",
    color: "Obsidian Black",
    img: SUV_IMG,
    badge: "Hot",
  },
  {
    id: 3,
    name: "Meridian Gran Turismo",
    type: "Coupe",
    year: 2023,
    price: 47200,
    mileage: 12400,
    engine: "2.0L I4 Turbo",
    power: "265 hp",
    transmission: "7-speed DCT",
    fuel: "Gasoline",
    color: "Pearl White",
    img: SEDAN_IMG,
    badge: "Used",
  },
  {
    id: 4,
    name: "Vanguard Terrain Pro",
    type: "SUV",
    year: 2023,
    price: 61800,
    mileage: 8700,
    engine: "3.5L V6 Hybrid",
    power: "320 hp",
    transmission: "6-speed Auto",
    fuel: "Hybrid",
    color: "Forest Green",
    img: SUV_IMG,
    badge: "Used",
  },
  {
    id: 5,
    name: "Atlas Prestige Sedan",
    type: "Sedan",
    year: 2024,
    price: 52300,
    mileage: 0,
    engine: "2.5L I4 Turbo",
    power: "295 hp",
    transmission: "8-speed Auto",
    fuel: "Gasoline",
    color: "Sapphire Blue",
    img: SEDAN_IMG,
    badge: "New",
  },
  {
    id: 6,
    name: "Falcon Electric GT",
    type: "Electric",
    year: 2024,
    price: 68000,
    mileage: 0,
    engine: "Dual Electric Motor",
    power: "450 hp",
    transmission: "Single-speed",
    fuel: "Electric",
    color: "Arctic White",
    img: SUV_IMG,
    badge: "New",
  },
];

const services = [
  {
    icon: "Car",
    title: "New Car Sales",
    desc: "Explore our full lineup of the latest models from top manufacturers. Every vehicle comes with full warranty coverage and free first service.",
  },
  {
    icon: "RefreshCw",
    title: "Trade-In Program",
    desc: "Get a fair, transparent valuation for your current vehicle. We handle all paperwork and make the trade-in process seamless and fast.",
  },
  {
    icon: "Wrench",
    title: "Certified Service Center",
    desc: "Factory-trained technicians using OEM parts. From routine maintenance to major repairs — your car is always in expert hands.",
  },
  {
    icon: "CreditCard",
    title: "Financing & Leasing",
    desc: "Flexible financing options tailored to your budget. We work with leading banks to secure the best rates for you.",
  },
  {
    icon: "Shield",
    title: "Extended Warranty",
    desc: "Protect your investment with our extended warranty packages. Comprehensive coverage for complete peace of mind.",
  },
  {
    icon: "Star",
    title: "VIP Concierge",
    desc: "Premium delivery to your door, personalized selection assistance, and a dedicated account manager for every purchase.",
  },
];

const navLinks = ["Home", "Inventory", "Services", "About", "Contact"];

type FilterType = "All" | "Sedan" | "SUV" | "Coupe" | "Electric";

export default function Index() {
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [filterType, setFilterType] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedCar, setSelectedCar] = useState<(typeof cars)[0] | null>(null);

  const filtered = cars.filter((c) => {
    const matchType = filterType === "All" || c.type === filterType;
    const matchSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPrice = c.price <= maxPrice;
    return matchType && matchSearch && matchPrice;
  });

  const scrollTo = (section: string) => {
    setActiveNav(section);
    setMobileMenu(false);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-outfit bg-[#F7F5F2] text-[#1A1A1A] min-h-screen">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="font-cormorant text-2xl font-bold tracking-wide text-[#1A1A1A]">
              Auto<span className="text-[#B8974A]">Elite</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  activeNav === link
                    ? "text-[#B8974A]"
                    : "text-[#555] hover:text-[#1A1A1A]"
                }`}
              >
                {link}
              </button>
            ))}
          </div>

          <a href="tel:+15551234567" className="hidden md:flex items-center gap-2 bg-[#1A1A1A] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#B8974A] transition-colors">
            <Icon name="Phone" size={14} />
            Call Us
          </a>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Icon name={mobileMenu ? "X" : "Menu"} size={22} />
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-[#E5E0D8] px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-left text-sm font-medium text-[#555] hover:text-[#B8974A] transition-colors"
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-px bg-[#B8974A]" />
              <span className="text-[#B8974A] text-sm font-medium tracking-[0.2em] uppercase">Premium Dealership</span>
            </div>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light text-white leading-tight mb-6">
              Drive Your
              <br />
              <span className="font-semibold italic text-[#D4AF65]">Dream</span>
              <br />
              Today.
            </h1>
            <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-md">
              Curated selection of premium vehicles. Transparent pricing, unmatched service, and a buying experience you'll love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo("Inventory")}
                className="bg-[#B8974A] hover:bg-[#D4AF65] text-white px-8 py-4 rounded-full font-medium text-sm tracking-wide transition-all hover:scale-105"
              >
                Browse Inventory
              </button>
              <button
                onClick={() => scrollTo("Contact")}
                className="border border-white/40 hover:border-white text-white px-8 py-4 rounded-full font-medium text-sm tracking-wide transition-all hover:bg-white/10"
              >
                Schedule Test Drive
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-3 divide-x divide-white/20">
            {[
              { num: "200+", label: "Vehicles in Stock" },
              { num: "15 yrs", label: "In Business" },
              { num: "4,800+", label: "Happy Clients" },
            ].map((s) => (
              <div key={s.label} className="text-center px-4">
                <div className="text-white font-cormorant text-2xl font-semibold">{s.num}</div>
                <div className="text-white/60 text-xs tracking-wide mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVENTORY */}
      <section id="inventory" className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-px bg-[#B8974A]" />
            <span className="text-[#B8974A] text-xs font-medium tracking-[0.2em] uppercase">Our Stock</span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-2">
            Browse Inventory
          </h2>
          <p className="text-[#777] text-base max-w-lg">
            Every vehicle is inspected, verified, and ready to drive. Filter by type, price, or search by name.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-[#E5E0D8]">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
            <div className="flex-1">
              <label className="text-xs font-medium text-[#888] tracking-wide uppercase block mb-2">Search</label>
              <div className="relative">
                <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA]" />
                <input
                  type="text"
                  placeholder="Search by name or type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#B8974A] bg-[#FAFAF8]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-[#888] tracking-wide uppercase block mb-2">Type</label>
              <div className="flex gap-2 flex-wrap">
                {(["All", "Sedan", "SUV", "Coupe", "Electric"] as FilterType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilterType(t)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      filterType === t
                        ? "bg-[#1A1A1A] text-white"
                        : "bg-[#F7F5F2] text-[#555] hover:bg-[#E5E0D8]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:w-48">
              <label className="text-xs font-medium text-[#888] tracking-wide uppercase block mb-2">
                Max Price: <span className="text-[#B8974A]">${maxPrice.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min={30000}
                max={100000}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#B8974A]"
              />
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#AAA]">
            <Icon name="Car" size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No vehicles match your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E5E0D8] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                onClick={() => setSelectedCar(car)}
              >
                <div className="relative h-52 overflow-hidden bg-[#F0EDE8]">
                  <img
                    src={car.img}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      car.badge === "New"
                        ? "bg-[#B8974A] text-white"
                        : car.badge === "Hot"
                        ? "bg-red-500 text-white"
                        : "bg-[#1A1A1A] text-white"
                    }`}>
                      {car.badge}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-xs font-semibold text-[#1A1A1A]">{car.type}</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-cormorant text-xl font-semibold text-[#1A1A1A]">{car.name}</h3>
                      <p className="text-[#888] text-xs mt-0.5">{car.year} · {car.color}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#B8974A] text-lg">${car.price.toLocaleString()}</p>
                      {car.mileage === 0 ? (
                        <p className="text-xs text-green-600 font-medium">Brand New</p>
                      ) : (
                        <p className="text-xs text-[#888]">{car.mileage.toLocaleString()} mi</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { icon: "Zap", label: car.power },
                      { icon: "Fuel", label: car.fuel },
                      { icon: "Settings", label: car.transmission.split(" ")[0] },
                      { icon: "Gauge", label: car.engine },
                    ].map((spec) => (
                      <div key={spec.label} className="flex items-center gap-1.5 text-xs text-[#666]">
                        <Icon name={spec.icon} size={12} className="text-[#B8974A]" />
                        <span>{spec.label}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-[#1A1A1A] hover:bg-[#B8974A] text-white py-2.5 rounded-xl text-sm font-medium transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-px bg-[#B8974A]" />
              <span className="text-[#B8974A] text-xs font-medium tracking-[0.2em] uppercase">What We Offer</span>
              <div className="w-8 h-px bg-[#B8974A]" />
            </div>
            <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-white mb-3">
              Our Services
            </h2>
            <p className="text-white/50 text-base max-w-lg mx-auto">
              From purchase to maintenance, we cover every aspect of your automotive journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="border border-white/10 rounded-2xl p-7 hover:border-[#B8974A]/50 hover:bg-white/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#B8974A]/15 flex items-center justify-center mb-5 group-hover:bg-[#B8974A]/25 transition-colors">
                  <Icon name={svc.icon} size={22} className="text-[#B8974A]" />
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-white mb-2">{svc.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-px bg-[#B8974A]" />
              <span className="text-[#B8974A] text-xs font-medium tracking-[0.2em] uppercase">Our Story</span>
            </div>
            <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-6 leading-tight">
              Built on Trust,<br />Driven by Passion.
            </h2>
            <p className="text-[#666] leading-relaxed mb-5">
              Since 2009, AutoElite has been the region's most trusted destination for premium vehicles. We believe buying a car should be an exciting, transparent, and stress-free experience.
            </p>
            <p className="text-[#666] leading-relaxed mb-8">
              Our team of certified specialists guides you through every step — from finding the perfect vehicle to seamless financing. We don't just sell cars; we build lasting relationships.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { num: "15+", label: "Years Experience" },
                { num: "50+", label: "Expert Staff" },
                { num: "99%", label: "Satisfaction Rate" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-cormorant text-3xl font-semibold text-[#B8974A]">{s.num}</p>
                  <p className="text-[#888] text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <button className="bg-[#1A1A1A] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#B8974A] transition-colors">
              Meet Our Team
            </button>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img src={HERO_IMG} alt="AutoElite Showroom" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-[#E5E0D8]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#B8974A] rounded-full flex items-center justify-center">
                  <Icon name="Award" size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1A1A1A]">Certified Dealer</p>
                  <p className="text-xs text-[#888]">National Auto Association</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-[#F0EDE8]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-px bg-[#B8974A]" />
              <span className="text-[#B8974A] text-xs font-medium tracking-[0.2em] uppercase">Get in Touch</span>
              <div className="w-8 h-px bg-[#B8974A]" />
            </div>
            <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-3">
              Let's Find Your Car
            </h2>
            <p className="text-[#777] max-w-md mx-auto">
              Have a question or ready to book a test drive? Reach out and our team will get back to you within an hour.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { icon: "Phone", title: "Call Us", info: "+1 (555) 123-4567", sub: "Mon–Sat, 9am–7pm" },
              { icon: "MapPin", title: "Visit Us", info: "1200 Auto Drive, Suite 10", sub: "Springfield, CA 90210" },
              { icon: "Mail", title: "Email Us", info: "hello@autoelite.com", sub: "Reply within 1 hour" },
            ].map((c) => (
              <div key={c.title} className="bg-white rounded-2xl p-6 text-center border border-[#E5E0D8]">
                <div className="w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={c.icon} size={18} className="text-[#B8974A]" />
                </div>
                <p className="font-cormorant text-lg font-semibold text-[#1A1A1A] mb-1">{c.title}</p>
                <p className="text-sm font-medium text-[#333]">{c.info}</p>
                <p className="text-xs text-[#888] mt-0.5">{c.sub}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#E5E0D8] shadow-sm">
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="text-xs font-medium text-[#888] uppercase tracking-wide block mb-1.5">Your Name</label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full px-4 py-3 rounded-xl border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#B8974A] bg-[#FAFAF8]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#888] uppercase tracking-wide block mb-1.5">Phone / Email</label>
                <input
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#B8974A] bg-[#FAFAF8]"
                />
              </div>
            </div>
            <div className="mb-5">
              <label className="text-xs font-medium text-[#888] uppercase tracking-wide block mb-1.5">Message</label>
              <textarea
                rows={4}
                placeholder="I'm interested in a test drive for the..."
                className="w-full px-4 py-3 rounded-xl border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#B8974A] bg-[#FAFAF8] resize-none"
              />
            </div>
            <button className="w-full bg-[#1A1A1A] hover:bg-[#B8974A] text-white py-3.5 rounded-xl text-sm font-medium transition-colors">
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111] text-white/60 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-cormorant text-xl font-semibold text-white">
            Auto<span className="text-[#B8974A]">Elite</span>
          </span>
          <p className="text-sm text-center">© 2024 AutoElite Dealership. All rights reserved.</p>
          <div className="flex gap-5 text-sm">
            {["Privacy Policy", "Terms of Use"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* CAR DETAIL MODAL */}
      {selectedCar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedCar(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={selectedCar.img}
                alt={selectedCar.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedCar(null)}
                className="absolute top-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white"
              >
                <Icon name="X" size={16} />
              </button>
              <div className="absolute bottom-3 left-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  selectedCar.badge === "New" ? "bg-[#B8974A] text-white" : selectedCar.badge === "Hot" ? "bg-red-500 text-white" : "bg-[#1A1A1A] text-white"
                }`}>
                  {selectedCar.badge}
                </span>
              </div>
            </div>
            <div className="p-7">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="font-cormorant text-2xl font-semibold text-[#1A1A1A]">{selectedCar.name}</h2>
                  <p className="text-[#888] text-sm">{selectedCar.year} · {selectedCar.color} · {selectedCar.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-[#B8974A]">${selectedCar.price.toLocaleString()}</p>
                  {selectedCar.mileage === 0 ? (
                    <p className="text-xs text-green-600 font-medium">Brand New</p>
                  ) : (
                    <p className="text-xs text-[#888]">{selectedCar.mileage.toLocaleString()} miles</p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: "Engine", value: selectedCar.engine, icon: "Settings" },
                  { label: "Power", value: selectedCar.power, icon: "Zap" },
                  { label: "Transmission", value: selectedCar.transmission, icon: "Gauge" },
                  { label: "Fuel Type", value: selectedCar.fuel, icon: "Fuel" },
                ].map((spec) => (
                  <div key={spec.label} className="bg-[#F7F5F2] rounded-xl p-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#B8974A]/15 rounded-lg flex items-center justify-center">
                      <Icon name={spec.icon} size={14} className="text-[#B8974A]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#888]">{spec.label}</p>
                      <p className="text-sm font-medium text-[#1A1A1A]">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="flex-1 bg-[#1A1A1A] hover:bg-[#B8974A] text-white py-3 rounded-xl text-sm font-medium transition-colors">
                  Request Test Drive
                </button>
                <button className="flex-1 border border-[#E5E0D8] hover:border-[#1A1A1A] text-[#1A1A1A] py-3 rounded-xl text-sm font-medium transition-colors">
                  Get Financing Info
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
