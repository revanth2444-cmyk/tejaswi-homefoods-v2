import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  Leaf,
  Heart,
  Star,
  ShieldCheck,
  Package,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Quote,
  Menu,
  X,
  ChevronRight,
  Search,
  MessageSquare,
  Sparkles,
  Award,
  Check,
  ExternalLink,
  ChevronUp
} from "lucide-react";
import { PRODUCT_CATEGORIES, FEATURES, REVIEWS, GALLERY_IMAGES, HERO_IMAGE } from "./data";
import { ProductCategory } from "./types";

// Helper to resolve dynamic icons cleanly
const getIconComponent = (name: string) => {
  switch (name) {
    case "Home": return <Home className="w-6 h-6" />;
    case "Leaf": return <Leaf className="w-6 h-6" />;
    case "Heart": return <Heart className="w-6 h-6" />;
    case "Star": return <Star className="w-6 h-6" />;
    case "ShieldCheck": return <ShieldCheck className="w-6 h-6" />;
    case "Package": return <Package className="w-6 h-6" />;
    default: return <Sparkles className="w-6 h-6" />;
  }
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Address variables
  const phoneVal = "8130777911";
  const addressVal = "58-2-4/2, Bagaiah Street, Near NTR Circle, Old P&T Colony, Patamata, Vijayawada, Andhra Pradesh 520010";
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Tejaswi+Home+Foods,+58-2-4%2F2,+Bagaiah+Street,+Near+NTR+Circle,+Old+P%26T+Colony,+Patamata,+Vijayawada,+Andhra+Pradesh+520010";
  
  // Standard formatted WhatsApp message link
  const whatsAppText = "Hello Tejaswi Home Foods, I am interested in your products. Please share today's available items and ordering details.";
  const whatsAppUrl = `https://wa.me/91${phoneVal}?text=${encodeURIComponent(whatsAppText)}`;

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter categories based on search query or category tabs
  const filteredCategories = PRODUCT_CATEGORIES.filter((category) => {
    const matchesTab = activeTab === "all" || category.id === activeTab;
    
    if (searchQuery.trim() === "") return matchesTab;
    
    const query = searchQuery.toLowerCase();
    const matchesTitle = category.title.toLowerCase().includes(query);
    const matchesItems = category.items.some(item => item.toLowerCase().includes(query));
    
    return matchesTab && (matchesTitle || matchesItems);
  });

  const scrollIntoView = (id: string) => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }, 100);
  };

  return (
    <div className="relative min-h-screen bg-[#fafaf9] selection:bg-brand-orange selection:text-white">
      
      {/* HEADER / NAVIGATION */}
      <nav id="navbar" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex flex-col group select-none">
              <span className={`font-display font-extrabold text-xl sm:text-2xl tracking-tight leading-none uppercase ${scrolled || mobileMenuOpen ? "text-[#064e3b]" : "text-white"} transition-colors duration-300`}>
                Tejaswi
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#f97316] uppercase leading-none mt-1.5 group-hover:text-amber-500 transition-colors duration-300">
                Home Foods
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {[
                { name: "Home", id: "hero" },
                { name: "About Us", id: "about" },
                { name: "Why Us", id: "why-us" },
                { name: "Categories", id: "categories" },
                { name: "Gallery", id: "gallery" },
                { name: "Reviews", id: "reviews" },
                { name: "Contact", id: "contact" }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollIntoView(link.id)}
                  className={`font-display font-semibold text-sm transition-colors duration-200 cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300 ${scrolled || mobileMenuOpen ? "text-[#064e3b]/85 hover:text-brand-orange" : "text-white/85 hover:text-brand-orange"}`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Header Actions */}
            <div className="hidden sm:flex items-center space-x-4">
              <a 
                href={whatsAppUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center justify-center px-4.5 py-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-semibold text-xs rounded-xl shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg gap-2"
                id="nav-whatsapp-btn"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2.5 rounded-xl transition-all duration-300 focus:outline-none ${scrolled || mobileMenuOpen ? "text-[#064e3b] hover:bg-stone-100" : "text-white hover:bg-white/10"}`}
                aria-label="Toggle menu"
                id="menu-toggle-btn"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 stroke-[2.5]" /> : <Menu className="w-6 h-6 stroke-[2.5]" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-stone-100 shadow-xl overflow-hidden"
              id="mobile-nav-panel"
            >
              <div className="px-4 py-6 space-y-3.5">
                {[
                  { name: "Home", id: "hero" },
                  { name: "About Us", id: "about" },
                  { name: "Why Us", id: "why-us" },
                  { name: "Categories", id: "categories" },
                  { name: "Gallery", id: "gallery" },
                  { name: "Reviews", id: "reviews" },
                  { name: "Contact", id: "contact" }
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollIntoView(link.id)}
                    className="block w-full text-left font-display font-semibold text-base py-2 text-[#064e3b]/90 hover:text-brand-orange border-b border-stone-50 pb-2.5 transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-full px-5 py-3 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-bold text-sm rounded-xl shadow-md gap-2.5"
                    id="mobile-whatsapp-btn"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    <span>WhatsApp Order</span>
                  </a>
                  <a
                    href={`tel:${phoneVal}`}
                    className="flex items-center justify-center w-full px-5 py-3 bg-stone-100 hover:bg-stone-200 text-[#064e3b] font-display font-bold text-sm rounded-xl gap-2.5"
                    id="mobile-call-btn"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now (8130777911)</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative scroll-mt-24 min-h-[92vh] sm:min-h-screen flex items-center pt-20 overflow-hidden bg-brand-green-dark">
        {/* Background photo under overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Tejaswi Home Foods Traditional Snacks and Pickles"
            className="w-full h-full object-cover opacity-35 scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Elegant gradient dark overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark via-brand-green-dark/85 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark via-brand-green-dark/60 to-transparent lg:block hidden"></div>
        </div>

        {/* Glowing artistic light spots */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-orange/15 rounded-full filter blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-green/20 rounded-full filter blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-white">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-8 flex flex-col items-start space-y-6 sm:space-y-8">
              
              {/* Catchy Headline */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
              >
                Authentic Homemade Taste <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-400">
                  Delivered with Love
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg lg:text-xl text-stone-200 font-light max-w-2xl leading-relaxed"
              >
                Traditional Snacks, Pickles, Sweets and Home Foods Prepared with Care and Quality Ingredients. No artificial preservatives, only grandmother’s culinary magic.
              </motion.p>

              {/* Hero Action Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row w-full sm:w-auto gap-4"
              >
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-extrabold text-base rounded-2xl shadow-lg hover:shadow-brand-orange/20 transition-all duration-300 hover:-translate-y-1 gap-3 group"
                  id="hero-whatsapp-btn"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>Order on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </a>

                <button
                  onClick={() => scrollIntoView("contact")}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/40 text-white font-display font-bold text-base rounded-2xl transition-all duration-300 hover:-translate-y-1 gap-2.5"
                  id="hero-location-btn"
                >
                  <MapPin className="w-5 h-5 text-brand-orange" />
                  <span>View Location</span>
                </button>
              </motion.div>

              {/* Value metrics */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="pt-6 sm:pt-8 w-full border-t border-white/10 grid grid-cols-3 gap-4"
              >
                <div>
                  <div className="flex items-center text-brand-orange">
                    <span className="font-display font-bold text-2xl sm:text-3xl">5.0</span>
                    <Star className="w-5 h-5 fill-current ml-1" />
                  </div>
                  <div className="text-xs sm:text-sm text-stone-300 font-medium">Google Rating</div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl sm:text-3xl text-white">100%</div>
                  <div className="text-xs sm:text-sm text-stone-300 font-medium">Pure Handmade</div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl sm:text-3xl text-white">Vijayawada</div>
                  <div className="text-xs sm:text-sm text-stone-300 font-medium">Authentic Heritage</div>
                </div>
              </motion.div>

            </div>

            {/* Hero Right Visual Column - Floats an attractive glass card (Anti-ai-slop, clean and stylish) */}
            <div className="lg:col-span-4 hidden lg:flex justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl max-w-sm"
              >
                <div className="relative rounded-2xl overflow-hidden mb-4">
                  <img
                    src="/src/assets/images/veg_pickles_category_1781673908992.jpg"
                    alt="Traditional Pickle Jar Close up"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-brand-orange px-2.5 py-1 rounded-lg text-xs font-bold font-display uppercase tracking-wider text-white">
                    Best Seller
                  </div>
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-1.5 flex items-center justify-between">
                  <span>Traditional Pickles</span>
                  <span className="text-brand-orange text-xs italic">Pure Wood-Pressed Oils</span>
                </h3>
                <p className="text-xs text-stone-200 leading-relaxed font-light mb-4">
                  Fresh mangoes, custom red chili spice mixes, and authentic Andhra family formulas carefully ground for absolute culinary bliss.
                </p>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full h-11 flex items-center justify-center bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-bold text-xs rounded-xl shadow-md transition-colors gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Request Menu Catalogue</span>
                </a>
              </motion.div>
            </div>

          </div>
        </div>

        {/* Separator Wave */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#fafaf9] clip-wave"></div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="scroll-mt-24 py-20 sm:py-28 bg-[#fafaf9] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
            
            {/* Left Column Image stack */}
            <div className="relative order-2 lg:order-1">
              {/* Main Image in styled frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 max-w-lg mx-auto">
                <img
                  src="/src/assets/images/sweets_snacks_category_1781673939366.jpg"
                  alt="Crafting Traditional Sweets"
                  className="w-full h-80 sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-serif italic text-lg sm:text-xl">"Handcrafted sweets and crisp hot snacks prepared under extreme hygiene."</p>
                </div>
              </div>
              
              {/* Floating micro decoration card */}
              <div className="absolute -bottom-8 -right-4 sm:right-6 bg-white border border-stone-200/60 shadow-xl rounded-2xl p-5 z-20 max-w-xs flex items-center gap-4 animate-bounce-slow">
                <div className="bg-amber-100 p-3 rounded-xl text-brand-orange">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-base text-brand-green">100% Preservative Free</div>
                  <div className="text-xs text-stone-500 font-medium">Safe and healthy for your family</div>
                </div>
              </div>
              
              {/* Back background decorative square offset */}
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-brand-orange-light rounded-3xl -z-0"></div>
            </div>

            {/* Right Column Content */}
            <div className="order-1 lg:order-2 flex flex-col justify-center space-y-6 sm:space-y-8">
              
              <div className="space-y-3">
                <span className="font-display font-bold text-sm tracking-widest text-brand-orange uppercase block">
                  ✨ Our Story & Heritage
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-green leading-tight">
                  About Tejaswi Home Foods
                </h2>
                <div className="w-16 h-1.5 bg-brand-orange rounded-full"></div>
              </div>

              <div className="text-stone-700 text-sm sm:text-base space-y-5.5 font-light leading-relaxed">
                <p className="text-slate-900 font-medium">
                  Tejaswi Home Foods brings authentic homemade snacks, pickles, sweets, and traditional foods to customers who value freshness, quality, and traditional taste.
                </p>
                <p>
                  Every product is prepared with carefully selected ingredients and traditional recipes to deliver the true homemade experience. Located in Patamata, Vijayawada, we are proud to honor our regional culinary legacy of exquisite, flavorful craftsmanship.
                </p>
                <p>
                  By standardizing pure wood-pressed peanut oil, top-grade sun-dried spices, and fresh farm harvests without resorting to food stabilizers or chemical coloring, we bring a health-first traditional gourmet experience directly to your table.
                </p>
              </div>

              {/* Checklist bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Ancestral Family Recipes",
                  "Authentic Andhra Spices",
                  "Small-Batch Fresh Preparation",
                  "Strict Hygienic Standards"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-stone-800 text-sm font-semibold">
                    <div className="bg-brand-green-light text-brand-green p-1.5 rounded-full">
                      <Check className="w-4 h-4 stroke-[3px]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* About Button Action */}
              <div className="pt-4">
                <button
                  onClick={() => scrollIntoView("categories")}
                  className="inline-flex items-center px-6 py-3.5 bg-brand-green hover:bg-brand-green-dark text-white font-display font-bold text-sm rounded-xl shadow-md transition-colors gap-2"
                >
                  <span>Explore Our Food Categories</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section id="why-us" className="scroll-mt-24 py-20 sm:py-28 bg-[#f5f5f4] relative overflow-hidden">
        
        {/* Artistic details */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-brand-orange/5 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="font-display font-extrabold text-sm tracking-widest text-brand-orange uppercase block">
              🛡️ Pure Promise
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-green">
              Why Choose Tejaswi Home Foods?
            </h2>
            <div className="w-16 h-1.5 bg-brand-orange rounded-full mx-auto"></div>
            <p className="text-stone-600 font-light text-base sm:text-lg">
              We focus heavily on culinary authenticity, clean handcrafting standards, and absolute food safety to ensure physical health and complete mental peace.
            </p>
          </div>

          {/* Features Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="bg-white border border-stone-200/50 hover:border-brand-orange/30 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group"
              >
                {/* Icon wrapper */}
                <div className="inline-flex items-center justify-center p-3.5 bg-brand-orange-light text-brand-orange rounded-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 mb-6 shadow-sm">
                  {getIconComponent(feature.icon)}
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-brand-green mb-3 group-hover:text-brand-orange transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-sm text-stone-600 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick trust banner */}
          <div className="mt-16 bg-white border border-brand-orange/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-6 shadow-md max-w-5xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="bg-brand-green-light text-brand-green p-3 rounded-full hidden sm:block">
                <Star className="w-8 h-8 fill-current" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-brand-green">Perfect 5.0 Star Rated on Google</h4>
                <p className="text-xs sm:text-sm text-stone-500 font-medium font-light">Join hundreds of happy foodies in Vijayawada who enjoy our pure homemade recipes weekly.</p>
              </div>
            </div>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-bold text-sm rounded-xl shadow-md transition-colors gap-2 cursor-pointer w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Talk to Us on WhatsApp</span>
            </a>
          </div>

        </div>
      </section>

      {/* PRODUCT CATEGORIES SECTION */}
      <section id="categories" className="scroll-mt-24 py-20 sm:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
            <span className="font-display font-extrabold text-sm tracking-widest text-brand-orange uppercase block">
              🍽️ Handcrafted Delicacies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-green">
              Our Premium Food Categories
            </h2>
            <div className="w-16 h-1.5 bg-brand-orange rounded-full mx-auto"></div>
            <p className="text-stone-600 font-light text-base sm:text-lg">
              Each order is prepared fresh on request. Search for your favorites or explore by category tabs below to generate your custom order directly on WhatsApp.
            </p>
          </div>

          {/* Search bar & Categories filter tabs */}
          <div className="bg-white border border-stone-200/60 rounded-2xl p-4 sm:p-6 mb-12 shadow-sm max-w-4xl mx-auto space-y-4 sm:space-y-6">
            
            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-stone-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="Search across Tomato Pickle, Ariselu, Dosa Batter, Nalla Karam, Sunnundalu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 sm:py-3.5 bg-[#fafaf9] border border-stone-300 focus:border-brand-orange rounded-xl focus:outline-none font-display font-light text-sm sm:text-base text-brand-green-dark placeholder:text-stone-400 transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-stone-400 hover:text-brand-orange font-display text-xs font-semibold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Filter Category Tabs */}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => { setActiveTab("all"); }}
                className={`px-4 py-2 rounded-xl font-display font-bold text-xs sm:text-sm tracking-wider cursor-pointer border transition-all ${activeTab === "all" ? "bg-brand-orange border-brand-orange text-white shadow-md shadow-brand-orange/15" : "bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100"}`}
              >
                All Categories
              </button>
              {PRODUCT_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => { setActiveTab(category.id); }}
                  className={`px-4 py-2 rounded-xl font-display font-bold text-xs sm:text-sm tracking-wider cursor-pointer border transition-all ${activeTab === category.id ? "bg-brand-orange border-brand-orange text-white shadow-md shadow-brand-orange/15" : "bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100"}`}
                >
                  {category.title}
                </button>
              ))}
            </div>

          </div>

          {/* Categories Listing Grid */}
          {filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white border border-stone-200/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col group h-full"
                >
                  {/* Photo with zoom effect */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="bg-brand-orange text-white font-display font-bold text-[10px] sm:text-xs tracking-wider uppercase px-2.5 py-1.5 rounded-lg shadow-sm">
                        Authentic Home Made
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display font-semibold text-xl text-brand-green mb-2 group-hover:text-brand-orange transition-colors">
                      {category.title}
                    </h3>
                    
                    <p className="text-xs text-stone-500 font-light leading-relaxed mb-4 flex-grow">
                      {category.description}
                    </p>

                    <div className="border-t border-stone-100 pt-4 mb-5">
                      <span className="font-display font-bold text-xs tracking-wider text-brand-green uppercase block mb-2">
                        Available Varieties:
                      </span>
                      {/* Pill style list of variety names */}
                      <div className="flex flex-wrap gap-1.5">
                        {category.items.map((item, keyIdx) => (
                          <span
                            key={keyIdx}
                            className="bg-stone-100 hover:bg-[#fff7ed] hover:text-brand-orange border border-stone-200/60 hover:border-brand-orange/20 text-stone-700 font-medium text-xs px-2.5 py-1 rounded-lg transition-colors"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full h-12 flex items-center justify-center bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-bold text-xs sm:text-sm rounded-xl shadow-md transition-colors gap-2"
                      id={`order-btn-${category.id}`}
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Order on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-stone-200 max-w-xl mx-auto p-8 space-y-4 shadow-sm">
              <span className="text-3xl">🏜️</span>
              <h3 className="font-display font-bold text-lg text-brand-green">No products found</h3>
              <p className="text-stone-500 font-light text-xs sm:text-sm">We couldn't find items matching "{searchQuery}". Try updating your query or filter keywords.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("all");
                }}
                className="px-4.5 py-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-semibold text-xs rounded-xl"
              >
                Reset Search Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="scroll-mt-24 py-20 sm:py-28 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="font-display font-extrabold text-sm tracking-widest text-brand-orange uppercase block">
              📸 Visual Delight
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-green">
              Our Food Gallery
            </h2>
            <div className="w-16 h-1.5 bg-brand-orange rounded-full mx-auto"></div>
            <p className="text-stone-600 font-light text-base sm:text-lg">
              A sensory feast of our handcrafted delicacies, prepared carefully under sanitised conditions. Click on any picture to view a close-up mockup.
            </p>
          </div>

          {/* Masonry Styled Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                onClick={() => setLightboxImage({ url: img.url, title: img.title })}
                className={`relative rounded-3xl overflow-hidden shadow-md border border-stone-200/50 cursor-pointer group ${
                  index % 3 === 0 ? "sm:row-span-2 sm:h-auto" : "h-full"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay hover cover details */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/90 via-brand-green-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-brand-orange text-xs font-bold font-display uppercase tracking-wider mb-1">
                    Tejaswi Home Foods
                  </span>
                  <h4 className="text-white font-display font-bold text-lg">
                    {img.title}
                  </h4>
                  <div className="flex items-center text-xs text-stone-200 gap-1.5 mt-2">
                    <span>View Fullscreen</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* GALLERY LIGHTBOX INTERACTIVE COMPONENT - MODAL */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10"
              aria-label="Close Lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl border border-white/20 bg-stone-900"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="w-full h-full max-h-[75vh] object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="bg-black/80 px-6 py-4.5 absolute bottom-0 left-0 right-0 border-t border-stone-800">
                <p className="font-display font-bold text-base text-white">{lightboxImage.title}</p>
                <p className="text-xs text-stone-400 font-light mt-0.5">Tejaswi Home Foods • Vijayawada</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="scroll-mt-24 py-20 sm:py-28 bg-[#f5f5f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="font-display font-extrabold text-sm tracking-widest text-brand-orange uppercase block">
              💬 Loved by the community
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-green">
              What Our Customers Say
            </h2>
            <div className="w-16 h-1.5 bg-brand-orange rounded-full mx-auto"></div>
            
            {/* Flawless star summary */}
            <div className="flex items-center justify-center gap-1.5 pt-2">
              <div className="flex text-amber-500">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="font-display font-bold text-base text-stone-800">5.0 Star Rated on Google</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-white border border-stone-200/60 rounded-3xl p-8 shadow-sm flex flex-col justify-between relative group hover:shadow-xl transition-all duration-300"
              >
                {/* Decorative quote icon top-right */}
                <span className="absolute top-6 right-8 text-stone-100 group-hover:text-amber-100 transition-colors pointer-events-none">
                  <Quote className="w-12 h-12 stroke-[6px] rotate-180" />
                </span>

                <div className="relative z-10 space-y-4">
                  {/* Reviews Star count */}
                  <div className="flex text-amber-500">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-sm text-stone-700 italic font-light leading-relaxed">
                    "{review.text}"
                  </p>
                </div>

                <div className="border-t border-stone-100 pt-5 mt-6 flex items-center space-x-3.5">
                  <div className="bg-brand-orange-light text-brand-orange w-10 h-10 rounded-full flex items-center justify-center font-display font-extrabold text-sm shadow-sm uppercase">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-green tracking-tight">
                      {review.name}
                    </h4>
                    {review.location && (
                      <span className="text-xs text-stone-400 font-medium font-light">
                        Verified Buyer • {review.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT & HOURS SECTION (Aesthetic grid, no tech larping) */}
      <section id="contact" className="scroll-mt-24 py-20 sm:py-28 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-display font-extrabold text-sm tracking-widest text-brand-orange uppercase block">
              📍 Visit / Order Now
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-green">
              Get in Touch with Us
            </h2>
            <div className="w-16 h-1.5 bg-brand-orange rounded-full mx-auto"></div>
            <p className="text-stone-600 font-light text-base sm:text-lg">
              Place your custom order or drop by our kitchen in Patamata, Vijayawada to pick up fresh handcrafted food items directly.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
            
            {/* Contact details Card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-brand-green to-brand-green-dark text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between">
              
              <div className="space-y-8">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-bold">Tejaswi Home Foods</h3>
                  <p className="text-stone-300 font-light text-xs sm:text-sm">Handcrafted With Absolute Cleanness and Traditional Love.</p>
                </div>

                <div className="space-y-6">
                  
                  {/* Phone Details */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/10 p-2.5 rounded-lg text-brand-orange mt-1">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs text-stone-300 font-semibold uppercase tracking-wider">Phone / WhatsApp</span>
                      <a href={`tel:${phoneVal}`} className="font-display font-extrabold text-lg sm:text-xl hover:text-brand-orange transition-colors">
                        +91 81307 77911
                      </a>
                    </div>
                  </div>

                  {/* Address Details */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/10 p-2.5 rounded-lg text-brand-orange mt-1 font-semibold">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs text-stone-300 font-semibold uppercase tracking-wider">Kitchen Address</span>
                      <p className="font-sans text-sm sm:text-base leading-relaxed text-stone-100 max-w-xs font-light">
                        58-2-4/2, Bagaiah Street,<br />
                        Near NTR Circle, Old P&T Colony,<br />
                        Patamata, Vijayawada,<br />
                        Andhra Pradesh - 520010
                      </p>
                    </div>
                  </div>

                  {/* Operational Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/10 p-2.5 rounded-lg text-brand-orange mt-1">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs text-stone-300 font-semibold uppercase tracking-wider">Business Hours</span>
                      <p className="font-sans font-bold text-sm sm:text-base text-stone-100">
                        7:30 AM – 9:30 PM <span className="text-brand-orange font-medium text-xs block mt-0.5 sm:inline sm:ml-2">● Open Seven Days A Week</span>
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Instant buttons inside contact block */}
              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${phoneVal}`}
                  className="flex-1 py-3.5 px-5 bg-white text-brand-green hover:bg-stone-100 font-display font-bold text-sm rounded-xl text-center shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3.5 px-5 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-bold text-sm rounded-xl text-center shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current text-white" />
                  <span>WhatsApp Order</span>
                </a>
              </div>

            </div>

            {/* View Location on Google Maps Right Block */}
            <div className="lg:col-span-6 bg-[#f5f5f4] border border-stone-200 rounded-3xl p-8 sm:p-10 shadow-md flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-bl-full pointer-events-none"></div>
              
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/20 px-3.5 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4 text-brand-orange" />
                  <span className="font-sans text-xs font-bold text-brand-orange uppercase tracking-wider">Location Map & Directions</span>
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green tracking-tight">
                    Visit Our Home Kitchen
                  </h3>
                  <p className="text-stone-600 font-sans font-light text-sm sm:text-base leading-relaxed">
                    We are established in the peaceful residential lanes of <strong className="font-semibold text-stone-800">Patamata, Vijayawada</strong>. Our home kitchen is prepared daily with high-standard hygiene to prepare your authentic delicacies.
                  </p>
                  <p className="text-stone-600 font-sans font-light text-sm sm:text-base leading-relaxed">
                    We invite you to come, visit, and directly pick up fresh jaggery sweets, traditional powders, or handmade pickles.
                  </p>
                </div>

                <div className="p-4 bg-white/80 backdrop-blur-sm border border-stone-200/60 rounded-2xl flex items-start gap-3">
                  <div className="p-2 bg-brand-green/5 text-brand-green rounded-xl font-bold mt-0.5">
                    💡
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-stone-800 uppercase tracking-widest leading-none">Note On Pickups</span>
                    <span className="text-xs text-stone-500 font-light leading-relaxed block mt-1">
                      Our items are prepared in daily custom batches. We highly recommend placing order on WhatsApp or calling ahead to confirm availability!
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-8 w-full">
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full px-6 py-4 bg-brand-green hover:bg-brand-green-dark text-white font-display font-bold text-base rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-0.5 gap-2.5"
                >
                  <span>Open Location on Google Maps</span>
                  <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-green-dark text-stone-200 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12">
            
            {/* Footer Left Area */}
            <div className="md:col-span-5 space-y-5">
              <a href="#" className="inline-flex items-center space-x-2 group">
                <div className="bg-brand-orange p-2 rounded-xl text-white">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white leading-tight">
                    Tejaswi Foods
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-brand-orange uppercase leading-none">
                    Traditional & Authentic
                  </span>
                </div>
              </a>
              <p className="text-stone-300 font-light text-xs sm:text-sm leading-relaxed max-w-sm">
                Authentic, fresh, homemade snacks, traditional powders, pure jaggery sweets, and savory pickles made with zero artificial preservatives or additives. Relish the unmatched local memories of Andhra’s kitchens.
              </p>
              
              {/* Star Rating Badge */}
              <div className="inline-flex items-center space-x-2 border border-white/10 bg-white/5 py-1.5 px-3 rounded-lg text-xs font-light">
                <Star className="w-4 h-4 text-amber-400 fill-current" />
                <span className="font-semibold text-stone-100">5.0 Star Tested</span>
                <span className="text-stone-400">|</span>
                <span>Vijayawada's Pride</span>
              </div>
            </div>

            {/* Footer Quick Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-display font-bold text-sm text-white tracking-widest uppercase">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm font-light">
                {[
                  { name: "About Story", id: "about" },
                  { name: "Why Traditional?", id: "why-us" },
                  { name: "Delicacy Catalogues", id: "categories" },
                  { name: "Product Gallery", id: "gallery" },
                  { name: "Client Testimonials", id: "reviews" },
                  { name: "Address Directions", id: "contact" }
                ].map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => scrollIntoView(item.id)}
                      className="hover:text-brand-orange transition-colors cursor-pointer text-stone-300 flex items-center"
                    >
                      <ChevronRight className="w-3.5 h-3.5 mr-1 text-brand-orange" />
                      <span>{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Contact Details */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-display font-bold text-sm text-white tracking-widest uppercase">
                Contact Information
              </h4>
              <div className="space-y-3.5 text-xs sm:text-sm font-light">
                <p className="flex items-start text-stone-300">
                  <MapPin className="w-4 h-4 text-brand-orange mr-2 mt-0.5 flex-shrink-0" />
                  <span>58-2-4/2, Bagaiah Street, Near NTR Circle, Old P&T Colony, Patamata, Vijayawada, Andhra Pradesh 520010</span>
                </p>
                <p className="flex items-center text-stone-300">
                  <Phone className="w-4 h-4 text-brand-orange mr-2 flex-shrink-0" />
                  <a href={`tel:${phoneVal}`} className="hover:text-brand-orange transition-colors">+91 81307 77911</a>
                </p>
                <p className="flex items-center text-stone-300">
                  <Clock className="w-4 h-4 text-brand-orange mr-2 flex-shrink-0" />
                  <span>Daily: 7:30 AM – 9:30 PM Selection</span>
                </p>
                <div>
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center px-4.5 py-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-display font-bold text-xs rounded-lg shadow transition-all gap-2 mt-2 w-full justify-center"
                    id="footer-whatsapp-btn"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>WhatsApp Order Button</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-stone-400 font-light flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Tejaswi Home Foods. All Rights Reserved. Prepared with hygiene, traditional recipes, and pure love.</p>
            <p className="font-display font-medium text-[10px] tracking-widest uppercase text-brand-orange">
              Traditional Food Taste Delivered Directly
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON (Pulsing, visible on all pages as requested) */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25d366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        title="Order on WhatsApp Now"
        aria-label="Order on WhatsApp Now"
        id="floating-whatsapp-btn"
      >
        <span className="absolute -left-32 top-3 bg-brand-green-dark text-white text-xs font-display font-bold px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md border border-white/10">
          Order on WhatsApp
        </span>
        {/* Pulsing decoration circle */}
        <span className="absolute inset-0 rounded-full bg-[#25d366] animate-ping opacity-40 pointer-events-none -z-10 group-hover:animate-none"></span>
        <MessageSquare className="w-6 h-6 fill-current" />
      </a>

      {/* BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-24 z-40 bg-white border border-stone-200 text-brand-green p-4 rounded-full shadow-xl hover:bg-stone-50 hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
            aria-label="Scroll to top"
            id="back-to-top-btn"
          >
            <ChevronUp className="w-5 h-5 text-brand-green stroke-[3px]" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
