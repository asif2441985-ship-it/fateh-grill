import { useState, FormEvent } from "react";
import { Star, MessageSquare, Award, Clock, ArrowRight } from "lucide-react";
import { Review } from "../types";

interface ReviewsSectionProps {
  onAddReview: (review: Omit<Review, "id" | "date">) => void;
  reviews: Review[];
}

export default function ReviewsSection({ onAddReview, reviews }: ReviewsSectionProps) {
  const [userName, setUserName] = useState("");
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState("");
  const [itemChosen, setItemChosen] = useState("Fateh Sizzling Mixed Platter");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableItemsList = [
    "Fateh Sizzling Mixed Platter",
    "Charcoal Lamb Shish Swords",
    "Oak-Smoked Chicken Tikka",
    "Tandoori Flame Beef Burger",
    "Smoky Double-Flame Cheeseburger",
    "Charred Cypriot Halloumi Stacker",
    "Sizzling Heavy-Skillet Kunafa",
    "Hickory-Smoked Mango Lassi",
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comments.trim()) return;

    onAddReview({
      name: userName,
      rating,
      comment: comments,
      itemOrdered: itemChosen,
    });

    setIsSubmitted(true);
    setUserName("");
    setComments("");
    setItemChosen("Fateh Sizzling Mixed Platter");

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  // Helper to color star rating
  const renderStars = (count: number, interactive = false, onClick?: (n: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((s) => {
          const filled = s <= count;
          return (
            <Star
              key={s}
              onClick={() => interactive && onClick && onClick(s)}
              className={`h-4.5 w-4.5 transition-all ${
                filled
                  ? "text-amber-500 fill-amber-500"
                  : "text-neutral-700 hover:text-neutral-500"
              } ${interactive ? "cursor-pointer hover:scale-110" : ""}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12" id="reviews-section">
      
      {/* Testimonials Header */}
      <div className="flex flex-col items-center text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-500">
          🔥 customer verified feedback
        </span>
        <h2 className="font-display text-3xl font-black text-white sm:text-4xl">
          What the Charcoal Grill Lovers Say
        </h2>
        <p className="text-sm text-neutral-400 max-w-xl">
          Real reviews seared with honesty. Taste the fire and smoke that keeps Fateh Grill fans lining up around the block.
        </p>
      </div>

      {/* Main Grid: Reviews Stats / Post Form + Live Review Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Stats Cards and Feedback Form */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Sizzling Stats Summary Box */}
          <div className="rounded-2xl border border-neutral-900 bg-neutral-900/30 p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
              <div>
                <span className="block text-[10px] font-mono uppercase text-neutral-500">OVERALL RATING</span>
                <span className="font-display font-black text-4xl text-white">4.9</span>
                <span className="font-mono text-sm text-neutral-400 pl-1">out of 5</span>
              </div>
              <div className="text-right">
                {renderStars(5)}
                <span className="block text-[10px] font-mono text-amber-500 mt-1 uppercase font-bold">Recommended by 99.2%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-neutral-950 p-4 border border-neutral-900">
                <Clock className="w-5 h-5 text-red-500 mb-2" />
                <h4 className="text-xs font-mono uppercase text-neutral-500">Hot Box Fresh</h4>
                <p className="text-sm font-bold text-neutral-200 mt-1">98% Sizzling Hot On Arrival</p>
              </div>
              <div className="rounded-xl bg-neutral-950 p-4 border border-neutral-900">
                <Award className="w-5 h-5 text-amber-500 mb-2" />
                <h4 className="text-xs font-mono uppercase text-neutral-500">Charcoal Mark</h4>
                <p className="text-sm font-bold text-neutral-200 mt-1">100% Raw Oak Wood Grill</p>
              </div>
            </div>
          </div>

          {/* Sizzling Opinion Submission Box */}
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-500" />
              <h3 className="font-display text-lg font-bold text-white">Share Your Taste Fire</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" id="feedback-review-form">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase text-neutral-400">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Bilal Fateh"
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-all"
                  id="review-form-username"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-neutral-400">Stars (Heat Level)</label>
                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-2.5 flex items-center h-10">
                    {renderStars(rating, true, setRating)}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-neutral-400">Dish You Savored</label>
                  <select
                    value={itemChosen}
                    onChange={(e) => setItemChosen(e.target.value)}
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-[10px] text-neutral-300 focus:border-amber-500 focus:outline-none h-10 cursor-pointer"
                    id="review-form-item-selector"
                  >
                    {availableItemsList.map((item, index) => (
                      <option key={index} value={item} className="bg-neutral-950">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase text-neutral-400">Your Dining Verdict</label>
                <textarea
                  required
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Tell us about the smoky meat, juicy skewers, heat sliders..."
                  className="w-full h-20 rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-all"
                  id="review-form-comments"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-red-650 hover:from-amber-600 hover:to-red-750 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-all cursor-pointer shadow-lg active:scale-98"
                id="btn-submit-review"
              >
                <span>Submit Sizzling Review</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {isSubmitted && (
              <div className="rounded-lg bg-green-950/40 border border-green-500/20 p-2 text-center text-[11px] font-medium text-green-400 animate-fade-in-down">
                🎉 Review published instantly! Claim 50 loyalty points inside your cart after buying.
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Review Dynamic Feed Grid */}
        <div className="lg:col-span-7 space-y-4">
          <span className="block text-xs font-mono uppercase tracking-widest text-neutral-500 pb-2">
            RECENT REVIEWS RECEIVED ({reviews.length})
          </span>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-neutral-800/80 bg-neutral-900/10 p-5 md:p-6 space-y-3 shadow-inner hover:border-neutral-800 hover:bg-neutral-900/20 transition-all duration-350"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-display font-medium text-white">{rev.name}</h4>
                    <span className="block text-[10px] font-mono text-neutral-500 mt-0.5">{rev.date}</span>
                  </div>
                  <div>
                    {renderStars(rev.rating)}
                  </div>
                </div>

                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  "{rev.comment}"
                </p>

                {rev.itemOrdered && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-800 border border-neutral-700/80 px-2.5 py-1 text-[10px] font-mono font-bold text-neutral-300 uppercase leading-none">
                    Savored: {rev.itemOrdered}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
