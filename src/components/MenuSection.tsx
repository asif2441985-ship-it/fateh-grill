import { useState } from "react";
import { Flame, Star, Zap, Plus } from "lucide-react";
import { MenuItem, FoodCategory } from "../types";

interface MenuSectionProps {
  menuItems: MenuItem[];
  onSelectProduct: (item: MenuItem) => void;
  customerPoints: number;
  onRedeemFreebie: (item: MenuItem, pointsCost: number) => void;
}

export default function MenuSection({
  menuItems,
  onSelectProduct,
  customerPoints,
  onRedeemFreebie,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | "all">("all");

  const categoriesSet: { id: FoodCategory | "all"; label: string; icon: string }[] = [
    { id: "all", label: "Sizzled All", icon: "🍽️" },
    { id: "grills", label: "charcoal Grills & Swords", icon: "🍢" },
    { id: "burgers", label: "Flame Burgers", icon: "🍔" },
    { id: "sides", label: "Premium Sides", icon: "🍟" },
    { id: "drinks", label: "Elixirs & Lassis", icon: "🍹" },
    { id: "desserts", label: "Skillets & Sweets", icon: "🍨" },
  ];

  // Filtering menu items category
  const filteredItems = selectedCategory === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === selectedCategory);

  const getHeatFlames = (level: number) => {
    if (level === 0) return <span className="text-neutral-600 font-mono text-[9px]">Mild 🍃</span>;
    return (
      <div className="flex gap-0.5 items-center">
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} className="w-3 h-3 text-red-500 fill-red-500 shrink-0" />
        ))}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="menu-browsing-section">
      
      {/* Category Selection Filter Line */}
      <div className="flex justify-start md:justify-center overflow-x-auto gap-2 pb-3 border-b border-neutral-900 scrollbar-none">
        {categoriesSet.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold whitespace-nowrap uppercase tracking-wider transition-all duration-300 pointer-events-auto cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-neutral-950 scale-103 shadow-md shadow-amber-500/10"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-700"
              }`}
              id={`filter-btn-${cat.id}`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bento style menu grids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {filteredItems.map((item) => {
          const isEligibleForFreebie = item.rewardsPointsCost && customerPoints >= item.rewardsPointsCost;
          
          return (
            <div
              key={item.id}
              onClick={() => onSelectProduct(item)}
              className="group relative rounded-3xl border border-neutral-900 bg-neutral-950/40 p-4 shrink-0 flex flex-col justify-between hover:border-neutral-850 hover:bg-neutral-900/60 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-350 cursor-pointer overflow-hidden animate-fade-in"
              id={`menu-item-card-${item.id}`}
            >
              <div>
                {/* Image visual wrapper */}
                <div className="relative h-44 w-full rounded-2xl bg-neutral-900 overflow-hidden mb-4 border border-neutral-800">
                  {/* Absolute subtle glowing overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/10 to-transparent" />
                  
                  {/* Floating food category icon or emoji for incredible aesthetic */}
                  <div className="absolute center h-12 w-12 bg-neutral-950/80 rounded-full flex items-center justify-center top-3 right-3 text-2xl border border-neutral-800 shadow-md group-hover:scale-110 transition-transform">
                    {item.category === "grills" ? "🍢" : item.category === "burgers" ? "🍔" : item.category === "sides" ? "🍟" : item.category === "drinks" ? "🍹" : "🍨"}
                  </div>

                  {/* High visual status tag overlay */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                    {item.tags.map((tg, idx) => (
                      <span key={idx} className="bg-amber-500 text-neutral-950 font-mono text-[9px] uppercase font-black px-2 py-0.5 rounded-md leading-none shadow">
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Text fields description */}
                <div className="space-y-2 text-left">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-display text-lg font-extrabold text-white group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-400 font-sans line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom stats and action buttons container */}
              <div className="mt-5 pt-4 border-t border-neutral-900 space-y-4">
                
                {/* Stats layout */}
                <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                  <div className="flex items-center gap-1">
                    <span className="text-zinc-600">Spice:</span>
                    {getHeatFlames(item.spicyLevel)}
                  </div>
                  <span>⚡ {item.calories} kCal</span>
                </div>

                {/* Pricing / Freebie Trigger Actions Panel */}
                <div className="flex items-center justify-between gap-3">
                  <div className="text-left">
                    <span className="block text-[8px] font-mono text-zinc-500 leading-none">ORDER FOR</span>
                    <span className="font-mono text-md font-bold text-white group-hover:text-amber-400 transition-colors">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex gap-1.5 items-center">
                    {/* Points Redemption Option */}
                    {item.rewardsPointsCost && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isEligibleForFreebie) {
                            onRedeemFreebie(item, item.rewardsPointsCost || 0);
                          }
                        }}
                        disabled={!isEligibleForFreebie}
                        title={isEligibleForFreebie ? `Claim this free with ${item.rewardsPointsCost} points!` : `You need ${item.rewardsPointsCost} loyalty rewards points to unlock this for free.`}
                        className={`rounded-xl px-2.5 py-2.5 font-mono text-[9px] font-black uppercase text-center border cursor-pointer transition-all ${
                          isEligibleForFreebie
                            ? "bg-amber-500/10 text-amber-500 border-amber-500/40 hover:bg-amber-500 hover:text-neutral-950 hover:border-amber-500"
                            : "bg-neutral-900/50 text-neutral-600 border-neutral-900 cursor-not-allowed"
                        }`}
                        id={`redeem-btn-${item.id}`}
                      >
                        Gift: {item.rewardsPointsCost}p
                      </button>
                    )}

                    {/* Standard add cart indicator */}
                    <div className="h-9 w-9 rounded-xl bg-neutral-900 hover:bg-amber-500 border border-neutral-850 hover:border-amber-500 group-hover:bg-amber-500/10 transition-all flex items-center justify-center">
                      <Plus className="w-4 h-4 text-neutral-300 group-hover:text-amber-500 group-hover:scale-110 transition-all" />
                    </div>
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
