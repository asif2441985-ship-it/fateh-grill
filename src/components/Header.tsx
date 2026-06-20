import { Flame, ShoppingBag, Award, MapPin, Sparkles } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  customerPoints: number;
  customerName: string;
}

export default function Header({
  activeTab,
  setActiveTab,
  cartCount,
  cartTotal,
  onOpenCart,
  customerPoints,
  customerName,
}: HeaderProps) {
  const tabs = [
    { id: "menu", label: "Sizzling Menu" },
    { id: "chef", label: "Chef's AI Grill Master", icon: <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" /> },
    { id: "reviews", label: "Grill Testimonials" },
    { id: "tracker", label: "Order Fire-Tracker" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo / Brand Name */}
        <div 
          onClick={() => setActiveTab("menu")} 
          className="flex cursor-pointer items-center gap-2 select-none group"
          id="header-brand-logo"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-red-600 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-all duration-300">
            <Flame className="h-6 w-6 text-white animate-bounce-slow" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              Fateh<span className="bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent"> Grill</span>
            </h1>
            <p className="hidden text-[10px] font-mono text-neutral-400 sm:block">
              SIZZLED OVER CHARCOAL
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-neutral-800 text-white border-b-2 border-amber-500 shadow-md shadow-amber-500/5"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls (Loyalty Points + Cart button) */}
        <div className="flex items-center gap-3">
          {/* Location status badge */}
          <div className="hidden md:flex items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs text-neutral-400">
            <MapPin className="h-3.5 w-3.5 text-amber-500" />
            <span>Flaming Hot Delivery (4.8★)</span>
          </div>

          {/* Loyalty Rewards Counter */}
          <div 
            className="flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/5 px-3 py-1.5 text-xs font-medium text-amber-400 shadow-inner group cursor-pointer hover:border-amber-500/50 transition-all duration-300"
            title={`${customerName}'s Loyalty points wallet. Spend them to claim free sides or milkshakes!`}
            id="loyalty-badge-header"
          >
            <Award className="h-4 w-4 text-amber-500 fill-amber-500/10 animate-pulse" />
            <div className="text-left leading-tight">
              <span className="block text-[8px] uppercase tracking-wider font-mono text-neutral-400 leading-none">Points Balance</span>
              <span className="font-mono text-sm font-bold text-white pr-0.5">{customerPoints}</span>
              <span className="text-[10px] font-mono text-amber-400/80">PTS</span>
            </div>
          </div>

          {/* Cart Bag Trigger */}
          <button
            onClick={onOpenCart}
            id="cart-btn-header"
            className="relative flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-800 hover:from-neutral-800 hover:to-neutral-700 p-2 sm:px-4 sm:py-2.5 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 group cursor-pointer shadow-lg active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 text-neutral-300 group-hover:text-amber-400 transition-colors duration-300" />
              {cartCount > 0 && (
                <span className="absolute -top-2.5 -right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 font-mono text-[10px] font-extrabold text-neutral-950 animate-bounce shadow-md border-2 border-neutral-900">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left">
              <span className="block text-[9px] uppercase tracking-wider text-neutral-400 font-mono leading-none">My Basket</span>
              <span className="font-mono text-sm font-semibold text-white">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Bar */}
      <div className="lg:hidden flex border-t border-neutral-800 overflow-x-auto justify-around py-1 bg-neutral-950 px-2 scrollbar-none scroll-smooth">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? "text-amber-400 bg-neutral-900 font-bold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
