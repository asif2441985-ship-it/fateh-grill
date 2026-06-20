import { useState, FormEvent } from "react";
import { X, ShoppingBag, Plus, Minus, Trash2, Award, Zap, Gift } from "lucide-react";
import { CartItem, MenuItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: (address: { name: string; phone: string; street: string; suite?: string }) => void;
  customerPoints: number;
  onRedeemWithPoints: (item: MenuItem, pointsCost: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  customerPoints,
  onRedeemWithPoints,
}: CartDrawerProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [suite, setSuite] = useState("");

  if (!isOpen) return null;

  // Compute stats
  const totals = cartItems.reduce(
    (acc, item) => {
      const lineCost = item.finalItemPrice * item.quantity;
      return {
        amount: acc.amount + lineCost,
        pointsCost: acc.pointsCost + (item.isFreeReward ? (item.menuItem.rewardsPointsCost || 0) * item.quantity : 0),
        regularAmount: acc.regularAmount + (item.isFreeReward ? 0 : lineCost),
      };
    },
    { amount: 0, pointsCost: 0, regularAmount: 0 }
  );

  // Earning points rate: 10 points per dollar spent on cash/card items
  const pointsToEarn = Math.floor(totals.regularAmount * 10);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !street.trim()) return;
    
    onCheckout({
      name,
      phone,
      street,
      suite,
    });

    // Clear checkout fields
    setName("");
    setPhone("");
    setStreet("");
    setSuite("");
  };

  // Redeemable items for quick shortcuts (from our side and drinks list)
  const REDEEMABLE_ITEMS_PRESETS = [
    { name: "Spice-Dusted Masala Wedges", id: "s1", cost: 150 },
    { name: "Fateh Garlic Toum & Wood Pita", id: "s3", cost: 130 },
    { name: "Hickory-Smoked Mango Lassi", id: "d1", cost: 200 },
    { name: "Zesty Spiced Mint Lemonade", id: "d2", cost: 150 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/85 backdrop-blur-sm animate-fade-in" id="cart-drawer-overlay">
      <div 
        className="w-full max-w-lg bg-neutral-950 border-l border-neutral-800 p-6 md:p-8 flex flex-col h-full animate-slide-left overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        id="cart-drawer-panel"
      >
        
        {/* Draw Header */}
        <div className="flex justify-between items-center pb-4 border-b border-neutral-900">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-amber-500" />
            <h3 className="font-display text-lg font-black text-white">Sizzling Basket</h3>
            <span className="font-mono text-xs bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-400">
              {cartItems.length} items
            </span>
          </div>
          
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Loyalty Spendings Highlights banner */}
        <div className="my-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex gap-3 items-center">
          <Award className="h-8 w-8 text-amber-400 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-white">Your Wallet: {customerPoints} Points Available</h4>
            <p className="text-[10px] text-neutral-400 leading-tight mt-0.5">
              Instantly buy fresh spices, mint lemonade, or garlic toum using points cost with no cash required!
            </p>
          </div>
        </div>

        {/* Empty basket state */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <span className="text-4xl animate-bounce">🍢</span>
            <h4 className="font-display font-bold text-white mt-4">Your Basket is Cold...</h4>
            <p className="text-xs text-neutral-500 max-w-xs mt-1.5 leading-relaxed">
              Fill it up with sizzling flame grills, tandoori double beef sliders, or fresh mango lassis from Fateh Grill!
            </p>
            
            {/* Quick point redeemers shortcut */}
            <div className="mt-8 border-t border-neutral-900 pt-6 w-full space-y-3">
              <span className="block text-[10px] font-mono uppercase text-neutral-500 tracking-wider">
                Claim Freebie directly with rewards points:
              </span>
              <div className="grid grid-cols-2 gap-2 text-left">
                {REDEEMABLE_ITEMS_PRESETS.map((p) => {
                  const eligible = customerPoints >= p.cost;
                  return (
                    <button
                      key={p.id}
                      disabled={!eligible}
                      onClick={() => {
                        const menuEquivalent: MenuItem = {
                          id: p.id,
                          name: p.name,
                          price: p.id === "s1" ? 4.49 : p.id === "s3" ? 3.99 : p.id === "d1" ? 4.99 : 3.99,
                          description: "",
                          category: p.id.startsWith("s") ? "sides" : "drinks",
                          spicyLevel: 0,
                          image: p.id,
                          tags: [],
                          rewardsPointsCost: p.cost,
                          customizable: false,
                          calories: 200,
                        };
                        onRedeemWithPoints(menuEquivalent, p.cost);
                      }}
                      className={`p-3 rounded-lg border text-xs text-left leading-tight flex flex-col justify-between h-20 transition-all cursor-pointer ${
                        eligible
                          ? "bg-amber-500/5 hover:bg-amber-500/10 text-white border-amber-500/20"
                          : "bg-neutral-900 text-neutral-600 border-neutral-900 cursor-not-allowed opacity-60"
                      }`}
                    >
                      <span className="font-bold line-clamp-1">{p.name}</span>
                      <span className="font-mono text-[10px] font-extrabold text-amber-500">
                        {p.cost} PTS {eligible ? "🔥 CLAIM" : "(Locked)"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Scrollable Items Block */
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 mt-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border bg-neutral-900/20 p-4 shrink-0 flex items-start gap-3 relative ${
                  item.isFreeReward
                    ? "border-amber-500/30 bg-amber-500/5"
                    : "border-neutral-900 hover:border-neutral-800"
                }`}
              >
                {/* Free Reward Tag Ribbon */}
                {item.isFreeReward && (
                  <span className="absolute -top-1.5 -right-1.5 rounded-full border border-amber-500 bg-amber-500/10 px-2 py-0.5 font-mono text-[8.5px] font-extrabold text-amber-400 tracking-wider">
                    REWARD FREEBIE
                  </span>
                )}

                {/* Main description and modifier text */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-white text-sm truncate">
                    {item.menuItem.name}
                  </h4>
                  
                  {/* Customized Options Strings summary */}
                  {item.menuItem.customizable && !item.isFreeReward && (
                    <div className="mt-1 flex flex-wrap gap-1 font-mono text-[9px] text-neutral-400">
                      <span className="bg-neutral-900 border border-neutral-800/80 px-1 py-0.25 rounded text-amber-500 font-bold">
                        Spice: Lvl {item.customization.spicyLevel}
                      </span>
                      {item.customization.extraCheese && (
                        <span className="bg-neutral-900 border border-neutral-800/80 px-1 py-0.25 rounded">
                          +Cheese
                        </span>
                      )}
                      {item.customization.extraSauces.map((s, index) => (
                        <span key={index} className="bg-neutral-900 border border-neutral-800/80 px-1 py-0.25 rounded">
                          +{s.split(" ")[0]}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Notes summary */}
                  {item.customization.specialNotes && (
                    <p className="text-[10px] text-zinc-500 italic mt-1 bg-zinc-900/30 p-1 rounded font-sans truncate">
                      "{item.customization.specialNotes}"
                    </p>
                  )}

                  {/* Pricing detail representation */}
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      {item.isFreeReward ? (
                        <span className="font-mono text-amber-500 text-xs font-black flex items-center gap-0.5">
                          <Gift className="w-3.5 h-3.5" />
                          Claimed: {item.menuItem.rewardsPointsCost} pts
                        </span>
                      ) : (
                        <span className="font-mono text-xs font-semibold text-neutral-300">
                          ${item.finalItemPrice.toFixed(2)} each
                        </span>
                      )}
                    </div>

                    {/* Quantity Selector Panel */}
                    <div className="flex items-center gap-1 bg-neutral-900 rounded-lg p-0.5 border border-neutral-800">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="h-6 w-6 rounded hover:bg-neutral-800 text-neutral-400 flex items-center justify-center transition-all cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      
                      <span className="w-6 text-center font-mono text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="h-6 w-6 rounded hover:bg-neutral-800 text-neutral-400 flex items-center justify-center transition-all cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                  </div>
                </div>

                {/* Rubbish disposal trigger */}
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  className="p-1 text-neutral-500 hover:text-red-500 cursor-pointer self-start transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Cart Summary & Checkout Details */}
        {cartItems.length > 0 && (
          <div className="border-t border-neutral-900 pt-5 space-y-5 mt-auto">
            
            {/* Price Calculations Column */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-4 space-y-2 font-sans text-xs">
              <div className="flex justify-between text-neutral-400 font-medium">
                <span>Subtotal Items</span>
                <span className="font-mono text-white">${totals.amount.toFixed(2)}</span>
              </div>
              
              {totals.pointsCost > 0 && (
                <div className="flex justify-between text-amber-500 font-medium font-mono">
                  <span>Loyalty Points Redeemed</span>
                  <span>-{totals.pointsCost} PTS</span>
                </div>
              )}

              <div className="flex justify-between text-neutral-400 font-medium">
                <span>Fast Flaming Delivery fee</span>
                <span className="font-mono text-green-400 text-right uppercase font-bold bg-green-950/20 px-1 border border-green-500/10 rounded">FREE</span>
              </div>

              {/* Point projection ticker */}
              <div className="flex items-center gap-1 text-[10px] text-amber-400 font-semibold bg-amber-500/5 p-2 rounded-lg border border-amber-500/10">
                <Zap className="h-3.5 h-3.5 fill-amber-400/20" />
                <span>Earn <strong className="font-mono text-white pr-0.5">{pointsToEarn}</strong> rewards points with this cash-equivalent checkout order!</span>
              </div>

              <div className="flex justify-between border-t border-neutral-800 pt-3 text-sm font-bold text-white">
                <span>Final Sizzled Amount</span>
                <span className="font-mono text-amber-500 text-lg font-black">
                  ${totals.regularAmount.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Fire delivery location parameters */}
            <form onSubmit={handleCheckoutSubmit} className="space-y-3" id="checkout-drawer-loc-form">
              <span className="block text-[10px] font-mono uppercase text-neutral-500 tracking-wider">
                Sizzling Delivery Destination
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-neutral-850 bg-neutral-900 p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                  id="checkout-name"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your Cellular"
                  className="w-full rounded-xl border border-neutral-850 bg-neutral-900 p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                  id="checkout-phone"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Delivery Street Address"
                  className="col-span-2 rounded-xl border border-neutral-850 bg-neutral-900 p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                  id="checkout-street"
                />
                <input
                  type="text"
                  value={suite}
                  onChange={(e) => setSuite(e.target.value)}
                  placeholder="Apt/Suite"
                  className="col-span-1 rounded-xl border border-neutral-850 bg-neutral-900 p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                  id="checkout-suite"
                />
              </div>

              {/* Order Checkout Placement Trigger */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-neutral-950 font-extrabold text-sm uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-green-500/10 active:scale-98 transition-all"
                id="btn-confirm-checkout-drawer"
              >
                <span>Sizzle Order & Dispatch</span>
                <span>•</span>
                <span className="font-mono text-sm leading-none font-black">${totals.regularAmount.toFixed(2)}</span>
              </button>
            </form>

          </div>
        )}

      </div>
    </div>
  );
}
