import { useEffect, useState } from "react";
import { Timer, Bike, ShieldCheck, Flame, UtensilsCrossed, Sparkles } from "lucide-react";
import { Order, OrderStatus } from "../types";

interface OrderTrackerProps {
  activeOrder: Order | null;
  onAdvanceStage: () => void;
  onSetStatus: (status: OrderStatus) => void;
}

export default function OrderTracker({
  activeOrder,
  onAdvanceStage,
  onSetStatus,
}: OrderTrackerProps) {
  const [dots, setDots] = useState(".");

  // Pulsing loading dot effect
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "." : prev + "."));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!activeOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-5" id="order-tracker-empty">
        <div className="relative inline-flex items-center justify-center p-6 bg-neutral-900 border border-neutral-800 rounded-3xl shrink-0">
          <Bike className="w-12 h-12 text-neutral-600 animate-pulse" />
          <span className="absolute -top-1 -right-1 block h-4 w-4 rounded-full bg-neutral-850 animate-ping border border-neutral-800" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-xl font-black text-white">No Charcoal Ignited Yet</h3>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
            Checkout any premium flame burger or lamb platter using cash or loyalty points, and we'll ignite the tracker to trace your order's heat!
          </p>
        </div>
      </div>
    );
  }

  // Define steps
  const steps: { status: OrderStatus; label: string; desc: string; icon: any }[] = [
    { status: "queued", label: "Order Queued", desc: "Chef reviewed the build", icon: <ShieldCheck className="w-4 h-4" /> },
    { status: "prepped", label: "Chef Marinating", desc: "Injecting Kashmiri spices", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { status: "grilling", label: "Charcoal Griling", desc: "Cooking over 450°C coals", icon: <Flame className="w-4 h-4" /> },
    { status: "sizzling", label: "Sealing Heat", desc: "Glazing sauces & boxing hot", icon: <Sparkles className="w-4 h-4" /> },
    { status: "dispatched", label: "On Courrier Bike", desc: "Thermal pouch speed-run", icon: <Bike className="w-4 h-4" /> },
    { status: "delivered", label: "Delivered Warm!", desc: "Bon Appétit from Fateh Grill", icon: <Timer className="w-4 h-4" /> },
  ];

  const currentStepIndex = steps.findIndex((s) => s.status === activeOrder.status);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="order-tracker-panel">
      
      {/* Tracker Card Frame */}
      <div className="rounded-3xl border border-neutral-800 bg-neutral-900/10 p-6 md:p-8 space-y-6 relative overflow-hidden backdrop-blur-md">
        
        {/* Flame effect overlay */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Heading information row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-900 pb-5">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400">
              REAL-TIME WOODFIRE PROGRESS
            </span>
            <h3 className="font-display text-xl font-extrabold text-white mt-1.5 flex items-center gap-2">
              Order {activeOrder.id}
            </h3>
            <p className="text-[11px] font-mono text-zinc-500 mt-1">
              Ignited at: {new Date(activeOrder.timestamp).toLocaleTimeString()}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="block text-[9px] uppercase font-mono text-neutral-400">ACTIVE EST. COURIER PREP</span>
            <span className="font-mono text-lg font-black text-amber-500 animate-pulse">
              {activeOrder.status === "delivered" ? "Completed ✨" : "12-14 Minutes Remaining"}
            </span>
          </div>
        </div>

        {/* Vertical or Horizontal Stepper progression */}
        <div className="relative py-4">
          <div className="absolute left-4 top-4 bottom-4 w-1 bg-neutral-900 rounded-full z-0 lg:left-1/2 lg:-translate-x-1/2" />
          
          <div className="space-y-8 relative z-10">
            {steps.map((st, index) => {
              const isPast = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isFuture = index > currentStepIndex;

              return (
                <div 
                  key={st.status} 
                  className={`flex flex-col lg:flex-row items-start gap-4 lg:gap-1 relative transition-all duration-300 ${
                    isCurrent ? "scale-101" : ""
                  }`}
                >
                  {/* Step point */}
                  <div className="flex items-center gap-4 lg:w-full lg:justify-between">
                    
                    {/* Left node label */}
                    <div className="hidden lg:block lg:w-[45%] lg:text-right pr-6">
                      <span className={`block font-display text-sm font-bold ${
                        isCurrent ? "text-amber-400 font-black" : isPast ? "text-neutral-400" : "text-neutral-600"
                      }`}>
                        {st.label}
                      </span>
                      <span className="block text-[11px] text-neutral-500 mt-0.5">
                        {st.desc}
                      </span>
                    </div>

                    {/* Middle glowing bullet bubble */}
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 z-10 border transition-all duration-300 ${
                      isCurrent 
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-neutral-950 border-amber-500 shadow-md shadow-amber-500/20 scale-110" 
                        : isPast 
                          ? "bg-neutral-900 text-amber-500 border-amber-500/40" 
                          : "bg-neutral-950 text-neutral-700 border-neutral-900"
                    }`}>
                      {st.icon}
                    </div>

                    {/* Right node (Mobile layout reading) */}
                    <div className="lg:w-[45%] lg:text-left pl-4">
                      {/* Mobile reading layout */}
                      <span className={`block lg:hidden font-display text-sm font-bold ${
                        isCurrent ? "text-amber-400" : isPast ? "text-neutral-300" : "text-neutral-600"
                      }`}>
                        {st.label}
                      </span>
                      <p className={`lg:hidden text-xs text-neutral-500 mt-0.5`}>
                        {st.desc}
                      </p>

                      {/* Dynamic ticker note displayed under the ACTIVE step */}
                      {isCurrent && (
                        <div className="mt-2 text-xs text-neutral-300 flex items-center gap-1.5 bg-neutral-900/60 p-2.5 rounded-xl border border-neutral-850 max-w-sm">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                          </span>
                          <span>{activeOrder.statusMessage}{dots}</span>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Items bought brief container */}
        <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-5 mt-6 space-y-3">
          <span className="text-[9px] uppercase font-mono text-neutral-500 block">
            Items in transit
          </span>
          <div className="divide-y divide-neutral-900">
            {activeOrder.items.map((line) => (
              <div key={line.id} className="py-2.5 flex justify-between text-xs">
                <div className="text-neutral-300">
                  <span className="font-bold text-amber-500 pr-1">{line.quantity}x</span> {line.menuItem.name} 
                  {line.isFreeReward && <span className="text-[9px] font-mono text-amber-500 pl-1 border border-amber-500/20 rounded ml-1 bg-amber-500/5 px-0.5">REWARD</span>}
                </div>
                <span className="font-mono text-neutral-400">
                  {line.isFreeReward ? "Freebie" : `$${(line.finalItemPrice * line.quantity).toFixed(2)}`}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-900 pt-3 flex justify-between font-mono text-xs text-neutral-400 font-semibold">
            <span>Points Earned Today</span>
            <span className="text-green-400">+{activeOrder.pointsEarned} PTS</span>
          </div>
        </div>

      </div>

      {/* Sizzling Testing Override dashboard (extremely beneficial for proving functionality!) */}
      <div className="rounded-3xl border border-amber-500/10 bg-neutral-950 p-6 space-y-4">
        <div>
          <span className="text-[9px] uppercase font-mono tracking-widest text-amber-500 font-bold block mb-1">
            🍢 Chef Fateh's Searing Cockpit (Dev Console Override)
          </span>
          <h4 className="text-sm font-bold text-white">Accelerate Kitchen Cook Times</h4>
          <p className="text-[11px] text-zinc-550 font-sans leading-tight mt-0.5">
            Normally, are orders cook sequentially over standard minutes. Since this is a digital display demo, click buttons to manually cycle cooking stages or trigger immediate couriers!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["queued", "prepped", "grilling", "sizzling", "dispatched", "delivered"].map((st) => (
            <button
              key={st}
              onClick={() => onSetStatus(st as OrderStatus)}
              className={`rounded-xl px-4 py-2 text-xs font-mono font-bold uppercase transition-all cursor-pointer border ${
                activeOrder.status === st
                  ? "bg-amber-500 text-neutral-950 border-amber-500 scale-102"
                  : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:bg-neutral-800"
              }`}
            >
              Set: {st}
            </button>
          ))}
          
          <button
            onClick={onAdvanceStage}
            disabled={activeOrder.status === "delivered"}
            className="rounded-xl px-4 py-2 text-xs font-bold uppercase bg-gradient-to-r from-amber-500 to-red-650 text-neutral-950 transition-all cursor-pointer disabled:opacity-40 select-none animate-pulse"
          >
            Advance Step 🌋
          </button>
        </div>
      </div>

    </div>
  );
}
