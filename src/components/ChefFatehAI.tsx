import { useState } from "react";
import { Flame, Sparkles, Timer, FlameKindling, Utensils, AlertCircle } from "lucide-react";
import { CartItem, MenuItem } from "../types";

interface ChefFatehAIProps {
  onAddComboToCart: (combo: {
    mainName: string;
    mainPrice: number;
    mainDesc: string;
    pairingName: string;
    pairingPrice: number;
    pairingDesc: string;
    spicyLevel: number;
  }) => void;
}

interface AIComboResult {
  recommendedItem: string;
  price: number;
  description: string;
  pairing: string;
  pairingPrice: number;
  pairingDescription: string;
  chefsSecretTip: string;
  prepTimeMinutes: number;
  spicyMeter: number;
  estimatedCalories: number;
}

export default function ChefFatehAI({ onAddComboToCart }: ChefFatehAIProps) {
  const [cravingInput, setCravingInput] = useState("");
  const [dietaryPrefs, setDietaryPrefs] = useState("");
  const [spiceLevel, setSpiceLevel] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIComboResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState(false);

  // Ready suggestions for quick craving injection
  const quickCravings = [
    { label: "🔥 Sizzling Spicy Chicken", craving: "Extreme spicy chicken tikka loaded with flavor, fresh spices and garlic toum." },
    { label: "🧀 Double Meat Cheesy Feast", craving: "Carb-loaded double beef patties, melted sharp cheddar, smoked and greasy." },
    { label: "🥗 Low-Carb Sizzler Skewers", craving: "High protein, healthy grilled lamb and chicken shish, grilled veggies, keto option." },
    { label: "🍹 Authentic Sweet Escape", craving: "Sizzling local sweets and a chilled hickory-infused lassi cream pairing." },
  ];

  const handleRecommend = async (customCraving?: string) => {
    setIsLoading(true);
    setErrorMsg("");
    setRecommendation(null);
    setSuccessMsg(false);

    const activeCraving = customCraving || cravingInput || "Chef's ultimate golden charcoal recommendation combo.";

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          craving: activeCraving,
          constraint: dietaryPrefs,
          spicyLevel: spiceLevel,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Server could not grill the request!");
      }

      const result: AIComboResult = await response.json();
      setRecommendation(result);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to reach Chef Fateh. Ensure your server is firing correctly!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddBundle = () => {
    if (!recommendation) return;
    onAddComboToCart({
      mainName: recommendation.recommendedItem,
      mainPrice: recommendation.price,
      mainDesc: recommendation.description,
      pairingName: recommendation.pairing,
      pairingPrice: recommendation.pairingPrice,
      pairingDesc: recommendation.pairingDescription,
      spicyLevel: recommendation.spicyMeter,
    });
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 5000);
  };

  const bundleTotal = recommendation ? (recommendation.price + recommendation.pairingPrice) : 0;
  // Apply a 15% bundle discount to make ordering AI suggested combos feel rewarding
  const bundleDiscounted = bundleTotal * 0.85;

  return (
    <div className="rounded-3xl border border-neutral-900 bg-neutral-950 p-6 md:p-8 shadow-xl max-w-4xl mx-auto my-6" id="chef-ai-section">
      
      {/* Brand Badge */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-amber-500 to-red-600 shadow-lg shadow-amber-500/10">
          <Sparkles className="h-6 w-6 text-white text-amber-100 fill-white/10 animate-spin-slow" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Chef Fateh's AI Grill Master</h2>
          <p className="text-xs text-neutral-400 font-sans">
            Tell the Chef what you craving. He will flare up a unique customized food & drink combo pack just for you!
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Parameters Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400">
              1. What sounds delicious today?
            </label>
            <textarea
              value={cravingInput}
              onChange={(e) => setCravingInput(e.target.value)}
              placeholder="e.g., I want juicy seared meat, extremely garlic/lemon flavored with golden wedges..."
              className="w-full h-24 rounded-xl border border-neutral-800 bg-neutral-900/60 p-3 text-sm text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition-all font-sans"
              id="ai-cravings-text"
            />
          </div>

          {/* Quick Click Tags */}
          <div className="space-y-1.5">
            <span className="block text-[10px] font-mono uppercase text-neutral-500">Or pick a chef quick-craving:</span>
            <div className="flex flex-wrap gap-2 text-left">
              {quickCravings.map((item, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCravingInput(item.craving);
                    handleRecommend(item.craving);
                  }}
                  className="rounded-lg border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs py-1.5 px-3 transition-all hover:border-amber-500/30 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400">
              2. Any dietary preferences or allergies?
            </label>
            <input
              type="text"
              value={dietaryPrefs}
              onChange={(e) => setDietaryPrefs(e.target.value)}
              placeholder="e.g., No cilantro, extra meat, gluten sensitive..."
              className="w-full rounded-xl border border-neutral-800 bg-neutral-900/60 p-3 text-sm text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-all font-sans"
              id="ai-constraints-text"
            />
          </div>

          {/* Sizzling spice slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400">
                3. Dynamic Heat (Spiciness Level)
              </label>
              <span className="font-mono text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
                Level {spiceLevel}/5
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm">🍃</span>
              <input
                type="range"
                min="1"
                max="5"
                value={spiceLevel}
                onChange={(e) => setSpiceLevel(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 rounded-lg bg-neutral-800 appearance-none cursor-pointer"
                id="ai-spice-slider"
              />
              <span className="text-sm animate-pulse">🔥</span>
            </div>
          </div>

          {/* Trigger Button */}
          <button
            onClick={() => handleRecommend()}
            disabled={isLoading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-600 hover:to-red-700 disabled:from-neutral-800 disabled:to-neutral-900 text-neutral-950 disabled:text-neutral-500 font-extrabold text-sm uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-lg shadow-amber-500/10 active:scale-98"
            id="btn-trigger-chef-recommendation"
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-950 border-t-transparent" />
                <span>Chef is Sear-Cooking custom recipe...</span>
              </>
            ) : (
              <>
                <FlameKindling className="h-4.5 w-4.5 text-neutral-950 animate-bounce" />
                <span>Fire Up AI Recommendation</span>
              </>
            )}
          </button>
        </div>

        {/* Results Container */}
        <div className="lg:col-span-7 flex flex-col justify-center min-h-[300px]">
          
          {/* Default Empty State */}
          {!recommendation && !isLoading && !errorMsg && (
            <div className="rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/10 p-8 text-center flex flex-col items-center justify-center">
              <Utensils className="h-10 w-10 text-neutral-600 mb-3" />
              <h4 className="font-display font-bold text-neutral-400">The Grills are hot and waiting!</h4>
              <p className="text-xs text-neutral-500 max-w-sm mt-1">
                Pick a suggest option on the left or design your custom cravings, then let Chef Fateh craft his signature meal combo.
              </p>
            </div>
          )}

          {/* Loading Animation Vibe */}
          {isLoading && (
            <div className="rounded-2xl border border-neutral-900 bg-neutral-900/30 p-8 text-center flex flex-col items-center justify-center space-y-4">
              <div className="relative flex items-center justify-center">
                {/* Simulated flame rings around spinning cook logo */}
                <div className="absolute w-16 h-16 rounded-full border-4 border-amber-500/10 border-t-amber-500 animate-spin" />
                <div className="absolute w-20 h-20 rounded-full border-4 border-red-500/5 border-b-red-500/40 animate-spin-slow" />
                <span className="text-3xl animate-bounce">🍢</span>
              </div>
              <div>
                <h4 className="font-display font-medium text-white text-lg">"Let's see what charcoal we should blow..."</h4>
                <p className="text-xs font-mono text-amber-500 mt-1 animate-pulse">
                  Stoking raw coals to 450°C • Searing spices • Blending lassi
                </p>
              </div>
            </div>
          )}

          {/* Error Message Box */}
          {errorMsg && (
            <div className="rounded-2xl border border-red-950/40 bg-red-900/5 p-6 text-center flex flex-col items-center justify-center">
              <AlertCircle className="h-10 w-10 text-red-500 mb-2" />
              <h4 className="font-display font-bold text-red-400">Chef's Fire Failed!</h4>
              <p className="text-xs text-neutral-400 max-w-md mt-1">
                {errorMsg}
              </p>
              <button 
                onClick={() => handleRecommend()}
                className="mt-4 text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/25 hover:bg-amber-500/20"
              >
                Try Grilling Again
              </button>
            </div>
          )}

          {/* Recommendation Presentation Card */}
          {recommendation && !isLoading && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 md:p-8 space-y-6 relative overflow-hidden shadow-2xl animate-fade-in">
              {/* Ribbon tag */}
              <div className="absolute -top-1 -right-1 flex h-14 w-14 overflow-hidden rounded-tr-xl">
                <div className="absolute h-2 w-2 bg-red-700 right-0 top-0" />
                <div className="absolute h-20 w-20 origin-center translate-x-2.5 -translate-y-2.5 rotate-45 bg-gradient-to-r from-amber-500 to-red-600 text-center text-[8px] font-extrabold text-white leading-[3rem] tracking-wider uppercase shadow-inner">
                  NEW COMBO
                </div>
              </div>

              {/* Header Title / Price */}
              <div>
                <span className="text-[10px] uppercase tracking-widest font-mono text-amber-400 font-bold block mb-1">
                  🔥 MAIN SIZZLER RECOMMENDATION
                </span>
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">
                    {recommendation.recommendedItem}
                  </h3>
                  <span className="font-mono text-lg font-bold text-white pr-6">
                    ${recommendation.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-neutral-300 font-sans mt-2.5 leading-relaxed">
                  {recommendation.description}
                </p>
                
                {/* Stats tags row */}
                <div className="flex flex-wrap gap-2 pt-3 font-mono">
                  <span className="bg-neutral-800 border border-neutral-700 text-neutral-300 text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                    <Timer className="w-3 h-3 text-red-500" />
                    Prep: {recommendation.prepTimeMinutes} Mins
                  </span>
                  <span className="bg-neutral-800 border border-neutral-700 text-neutral-300 text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                    🔥 Heat Score: {recommendation.spicyMeter}/5
                  </span>
                  <span className="bg-neutral-800 border border-neutral-700 text-neutral-300 text-[10px] font-bold px-2.5 py-1 rounded-md">
                    ⚡ {recommendation.estimatedCalories} Calories
                  </span>
                </div>
              </div>

              {/* Sub-pairing element */}
              <div className="border-t border-neutral-800/80 pt-5">
                <span className="text-[10px] uppercase tracking-widest font-mono text-green-400 font-bold block mb-1">
                  🥤 MATCHED SIDE / DRINK PAIRING
                </span>
                <div className="flex justify-between items-center">
                  <h4 className="font-display font-extrabold text-medium text-white">
                    {recommendation.pairing}
                  </h4>
                  <span className="font-mono text-xs font-semibold text-neutral-300">
                    +${recommendation.pairingPrice.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-1 font-sans">
                  {recommendation.pairingDescription}
                </p>
              </div>

              {/* Chef secret tip box */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs">
                <div className="flex items-center gap-2 mb-1.5 font-bold text-amber-400">
                  <span>👨‍🍳 Chef Fateh's Sizzling Secret:</span>
                </div>
                <p className="text-neutral-300 font-sans italic leading-relaxed">
                  "{recommendation.chefsSecretTip}"
                </p>
              </div>

              {/* Checkout / Bundle Order Box */}
              <div className="border-t border-neutral-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <span className="line-through font-mono">Combo Regular: ${bundleTotal.toFixed(2)}</span>
                    <span className="rounded bg-red-950/40 border border-red-500/20 text-red-400 font-mono text-[9px] px-1 font-extrabold">-15% BUNDLE DROP</span>
                  </div>
                  <span className="font-mono text-2xl font-black text-amber-400">
                    ${bundleDiscounted.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={handleAddBundle}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-neutral-950 font-bold text-xs uppercase tracking-wide cursor-pointer transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
                >
                  <Flame className="w-4.5 h-4.5 text-neutral-950 animate-pulse fill-neutral-950/20" />
                  Add AI Bundle Package to Basket
                </button>
              </div>

              {successMsg && (
                <div className="rounded-lg bg-green-950/40 border border-green-500/20 p-2.5 text-center text-xs font-medium text-green-400 animate-fade-in-down">
                  🎉 Combo bundled successfully! Check your Sizzling Basket in the header to checkout.
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
