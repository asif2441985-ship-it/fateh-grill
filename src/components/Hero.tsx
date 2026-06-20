import { useEffect, useState } from "react";
import { Flame, Star, Timer, ShieldCheck, Zap } from "lucide-react";

interface HeroProps {
  onOrderNow: () => void;
  onAskChef: () => void;
}

export default function Hero({ onOrderNow, onAskChef }: HeroProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 44, seconds: 12 });

  // Sizzling Midnight Deal Countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 3, minutes: 59, seconds: 59 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatNum = (num: number) => num.toString().padStart(2, "0");

  const statCards = [
    { icon: <Flame className="w-5 h-5 text-orange-500 animate-pulse fill-orange-500/20" />, text: "450°C Real Charcoal", desc: "No gas, pure woodfire" },
    { icon: <ShieldCheck className="w-5 h-5 text-amber-500" />, text: "100% Halal Prime Cuts", desc: "Premium hand-selected cuts" },
    { icon: <Timer className="w-5 h-5 text-red-500 animate-spin-slow" />, text: "Swift Fire Prep", desc: "Grilled box-fresh in mins" },
  ];

  // Path to the image we generated earlier
  const heroImageUrl = "/src/assets/images/fateh_grill_hero_1781969242181.jpg";

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-12 md:py-20 lg:py-24 border-b border-neutral-900">
      {/* Visual Overlay of the flame charcoal image */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src={heroImageUrl}
          alt="Fateh Grill Sizzling Charcoal"
          className="h-full w-full object-cover object-center scale-102 filter brightness-[0.7] contrast-[1.1]"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Dark Gradients to fade out edges */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-neutral-950" />
      </div>

      {/* Floating Sparkling Fire Embers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="fire-ember w-1.5 h-1.5 top-3/4 left-1/4" style={{ animationDelay: "0s", animationDuration: "5s" }} />
        <div className="fire-ember w-2 h-2 top-2/3 left-1/2" style={{ animationDelay: "1s", animationDuration: "6s" }} />
        <div className="fire-ember w-1 h-1 top-4/5 left-2/3" style={{ animationDelay: "2.5s", animationDuration: "4s" }} />
        <div className="fire-ember w-2 h-2 top-1/2 left-4/5" style={{ animationDelay: "0.5s", animationDuration: "7s" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Text Details */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-400 backdrop-blur-sm shadow-inner uppercase tracking-widest font-mono">
              <Zap className="h-3.5 w-3.5 animate-bounce text-amber-400 fill-amber-400/20" />
              Sizzling charcoal masterwork series
            </div>

            {/* Main Header */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:leading-[1.12]">
              Searing Heat.<br />
              <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
                Charcoal-Fueled Soul.
              </span>
            </h1>

            {/* Sub description */}
            <p className="mx-auto max-w-2xl text-base text-neutral-300 md:text-lg lg:mx-0 font-sans leading-relaxed">
              At <strong className="text-white">Fateh Grill</strong>, we do not bake or shallow fry. We lock in deep smoky moisture under <span className="text-amber-400 font-medium">450°C glowing wood coals</span>. Savor the smoky tandoor flame cuts, kebab swords, and cheese-smothered burgers customized precisely to your craving.
            </p>

            {/* Call To Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOrderNow}
                id="btn-hero-order-now"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-600 hover:to-red-700 px-8 py-4 text-base font-bold text-white shadow-xl shadow-amber-950/40 hover:shadow-amber-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
              >
                <Flame className="w-5 h-5 fill-white" />
                Explore Sizzling Menu
              </button>
              
              <button
                onClick={onAskChef}
                id="btn-hero-ask-chef"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900/60 hover:bg-neutral-800/80 px-8 py-4 text-base font-bold text-white backdrop-blur-sm hover:border-amber-500/40 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-lg group-hover:scale-110 transition-transform">👨‍🍳</span>
                Ask Chef Fateh's AI
              </button>
            </div>

            {/* Glowing trust factor badges */}
            <div className="flex items-center justify-center lg:justify-start gap-5 pt-3 text-neutral-400 text-xs">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-bold text-neutral-200">4.9/5</span> on 2,500+ Local Reviews
              </span>
              <span className="text-neutral-700">|</span>
              <span className="flex items-center gap-1">
                🚀 Average Delivery: <span className="font-bold text-neutral-200">24 mins</span>
              </span>
            </div>
          </div>

          {/* Hero Right: Flash Countdown Promotion */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-3xl border border-neutral-800 bg-neutral-950/90 p-6 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-amber-500/30 transition-all duration-500">
              
              {/* Card visual background glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all duration-500" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-red-500/5 rounded-full blur-2xl" />

              <div className="space-y-6 text-center">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-3 py-1 text-xs font-mono font-bold text-red-500 uppercase tracking-widest leading-none">
                    Flash Flame Deal
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    Double Loyalty Points!
                  </h3>
                  <p className="mt-1.5 text-xs text-neutral-400 font-sans">
                    Order any sizzling grill combo in the next hours to claim <span className="text-amber-400 font-bold">2X reward points</span>! Redundant points buy free milkshakes!
                  </p>
                </div>

                {/* Sizzling Digital Timer Panel */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-3 shadow-inner">
                    <span className="block font-mono text-3xl font-extrabold text-white tracking-widest">
                      {formatNum(timeLeft.hours)}
                    </span>
                    <span className="mt-1 block text-[9px] uppercase font-mono tracking-wider text-neutral-500">Hours</span>
                  </div>
                  <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-3 shadow-inner">
                    <span className="block font-mono text-3xl font-extrabold text-amber-500 tracking-widest">
                      {formatNum(timeLeft.minutes)}
                    </span>
                    <span className="mt-1 block text-[9px] uppercase font-mono tracking-wider text-neutral-500">Mins</span>
                  </div>
                  <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-3 shadow-inner">
                    <span className="block font-mono text-3xl font-extrabold text-red-500 tracking-widest">
                      {formatNum(timeLeft.seconds)}
                    </span>
                    <span className="mt-1 block text-[9px] uppercase font-mono tracking-wider text-neutral-500">Secs</span>
                  </div>
                </div>

                {/* Dynamic Call to Action */}
                <div className="rounded-2xl bg-neutral-900 border border-neutral-800/80 py-3.5 px-4 flex justify-between items-center text-left">
                  <div>
                    <span className="block text-[9px] font-mono uppercase text-neutral-500">Tonight's Combo Special</span>
                    <span className="text-xs text-white font-semibold">Tandoori Beef + Mango Lassi Combo</span>
                  </div>
                  <span className="font-mono text-green-400 font-bold text-sm bg-green-950/30 border border-green-500/20 px-2 py-0.5 rounded-lg">$15.99</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sizzling Highlight Stat Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((card, i) => (
            <div 
              key={i} 
              className="flex items-center gap-4 rounded-2xl border border-neutral-900 bg-neutral-900/30 p-5 backdrop-blur-sm hover:border-neutral-800 transition-all duration-300"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800">
                {card.icon}
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-white">{card.text}</h4>
                <p className="text-xs text-neutral-400 mt-0.5">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
