import { useState, useEffect } from "react";
import { X, ShieldPlus, Flame, FlameKindling, Info, Plus, Minus } from "lucide-react";
import { MenuItem, CustomizationOptions } from "../types";

interface ItemCustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, customization: CustomizationOptions, quantity: number) => void;
}

export default function ItemCustomizerModal({
  item,
  onClose,
  onAddToCart,
}: ItemCustomizerModalProps) {
  const [spicyLevel, setSpicyLevel] = useState(2);
  const [extraCheese, setExtraCheese] = useState(false);
  const [selectedSauces, setSelectedSauces] = useState<string[]>([]);
  const [specialNotes, setSpecialNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Available sauces with small pricing modifiers
  const AVAILABLE_SAUCES = [
    { id: "toum", name: "Lebanese Garlic Toum Whip", price: 0.50 },
    { id: "fire", name: "Fateh Fire Glaze Sauce", price: 0.75 },
    { id: "harissa", name: "Hickory Apricot Harissa", price: 0.50 },
    { id: "raita", name: "Cooling Cardamom Cucumber Raita", price: 0.50 },
  ];

  // Initialize spice based on the item default
  useEffect(() => {
    if (item) {
      setSpicyLevel(item.spicyLevel);
      setExtraCheese(false);
      setSelectedSauces([]);
      setSpecialNotes("");
      setQuantity(1);
    }
  }, [item]);

  if (!item) return null;

  const toggleSauce = (sauceName: string) => {
    setSelectedSauces((prev) =>
      prev.includes(sauceName)
        ? prev.filter((s) => s !== sauceName)
        : [...prev, sauceName]
    );
  };

  // On-the-fly dynamic prices calculation
  const getSingleModifiedPrice = () => {
    let base = item.price;
    if (extraCheese) base += 1.50;
    
    // Add sauces prices
    selectedSauces.forEach((sauceName) => {
      const sauceObj = AVAILABLE_SAUCES.find((s) => s.name === sauceName);
      if (sauceObj) base += sauceObj.price;
    });

    return base;
  };

  const finalSinglePrice = getSingleModifiedPrice();
  const totalPrice = finalSinglePrice * quantity;

  const handleAdd = () => {
    const customization: CustomizationOptions = {
      spicyLevel,
      extraCheese,
      extraSauces: selectedSauces,
      specialNotes,
    };
    onAddToCart(item, customization, quantity);
    onClose();
  };

  // Spicy index helper
  const getSpiceDescriptor = (lvl: number) => {
    switch (lvl) {
      case 0: return "Sweet & Mild (Cooling)";
      case 1: return "Mild (Slight warm tingle)";
      case 2: return "Medium (Traditional Fateh kick)";
      case 3: return "Sizzling (Searing Charcoal Flare) 🔥";
      case 4: return "Fateh Fire House (Sweat beads forming) 🔥🔥";
      case 5: return "Absolute Inferno (Chef's Challenge!) ☠️🔥";
      default: return "Spicy";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in" id="customizer-modal-overlay">
      
      {/* Container Card */}
      <div 
        className="relative w-full max-w-lg rounded-3xl border border-neutral-800 bg-neutral-950 p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
        id="customizer-modal-content"
      >
        {/* Closed trigger */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-8 w-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Product Brief */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest leading-none">
            {item.category}
          </div>
          
          <h2 className="font-display text-2xl font-black text-white leading-tight">
            Customize {item.name}
          </h2>
          
          <p className="text-xs text-neutral-400 font-sans leading-relaxed">
            {item.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-neutral-500 font-mono">
            <span>⚡ Estimated Calories: <span className="text-neutral-300 font-semibold">{item.calories} kCal</span></span>
            <span>•</span>
            <span>Base Price: <span className="text-neutral-300 font-semibold">${item.price.toFixed(2)}</span></span>
          </div>
        </div>

        {/* Scrollable Customization Slots */}
        <div className="mt-6 space-y-6 border-t border-neutral-900 pt-6">
          
          {/* Spicy Customizer Selector (if customizable) */}
          {item.customizable && (
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-neutral-900/40 p-2 rounded-lg border border-neutral-800">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                  Choose Spitfire Heat
                </span>
                <span className="font-mono text-xs font-bold text-amber-500">
                  {getSpiceDescriptor(spicyLevel)}
                </span>
              </div>
              
              <div className="flex justify-between gap-1">
                {[0, 1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSpicyLevel(level)}
                    className={`flex-1 py-2.5 rounded-xl text-center font-mono font-bold text-xs transition-all cursor-pointer ${
                      spicyLevel === level
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-neutral-950 scale-105 shadow-md shadow-amber-500/20"
                        : "bg-neutral-900 text-neutral-400 border border-neutral-800/80 hover:bg-neutral-850"
                    }`}
                  >
                    Lvl {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Extra Cheesy (burgers, grills, side wedges) */}
          {item.customizable && ["burgers", "grills", "sides"].includes(item.category) && (
            <div className="flex items-center justify-between p-4 rounded-2xl border border-neutral-900 bg-neutral-900/20 hover:border-neutral-800 transition-all">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800">
                  <ShieldPlus className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Extra Melted Monterey Jack Cheese</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">Sizzled right on the coal grill for golden crust lines.</p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => setExtraCheese(!extraCheese)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
                  extraCheese
                    ? "bg-amber-500/10 text-amber-400 border-amber-500/40"
                    : "bg-neutral-900 text-neutral-500 border-neutral-800/80"
                }`}
              >
                {extraCheese ? "+$1.50 Loaded" : "+$1.50 Add"}
              </button>
            </div>
          )}

          {/* Custom Gourmet Addon Sauces */}
          {item.customizable && (
            <div className="space-y-3">
              <span className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                Blend Gourmet Condiment Dips
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AVAILABLE_SAUCES.map((sauce) => {
                  const isChecked = selectedSauces.includes(sauce.name);
                  return (
                    <button
                      key={sauce.id}
                      type="button"
                      onClick={() => toggleSauce(sauce.name)}
                      className={`flex justify-between items-center p-3 rounded-xl border text-left transition-all text-xs font-medium cursor-pointer ${
                        isChecked
                          ? "bg-neutral-900 text-white border-amber-500/30 shadow-sm"
                          : "bg-neutral-950 text-neutral-400 border-neutral-900 hover:bg-neutral-900/60"
                      }`}
                    >
                      <span>{sauce.name}</span>
                      <span className="font-mono text-amber-500 font-bold ml-1 shrink-0">
                        +${sauce.price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Kitchen notes details */}
          <div className="space-y-2">
            <span className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
              Kitchen Notes / Instruction
            </span>
            <input
              type="text"
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="e.g., Rare seared, sauces on the side please..."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-900/60 p-3 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-all font-sans"
              id="custom-kitchen-notes"
            />
          </div>

          {/* Quantity & Trigger */}
          <div className="border-t border-neutral-900 pt-6 flex items-center justify-between gap-4">
            
            {/* Quantity counters */}
            <div className="flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-8 w-8 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              
              <span className="w-10 text-center font-mono text-sm font-black text-white">
                {quantity}
              </span>
              
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="h-8 w-8 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Total and Order placement */}
            <button
              onClick={handleAdd}
              className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-red-650 hover:from-amber-600 hover:to-red-750 text-neutral-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer shadow-lg shadow-amber-950/20 active:scale-98"
              id="btn-add-customized-item-to-cart"
            >
              <span>Add customized basket</span>
              <span className="font-mono text-sm text-neutral-950 font-black">
                ${totalPrice.toFixed(2)}
              </span>
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
