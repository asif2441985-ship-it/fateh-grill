import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import ChefFatehAI from "./components/ChefFatehAI";
import ItemCustomizerModal from "./components/ItemCustomizerModal";
import CartDrawer from "./components/CartDrawer";
import OrderTracker from "./components/OrderTracker";
import ReviewsSection from "./components/ReviewsSection";
import { MENU_ITEMS, MOCK_REVIEWS } from "./data";
import { MenuItem, CustomizationOptions, CartItem, Order, OrderStatus, Review, Customer } from "./types";
import { Award, Flame, MapPin, Sparkles } from "lucide-react";

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>("menu");
  
  // Cart & Loyalty State
  // Initial gift of 550 Loyalty Points to test physical points redemption workflows.
  const [customerPoints, setCustomerPoints] = useState<number>(550);
  const [userName, setUserName] = useState<string>("Baitullah Fateh");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  
  // Customizer
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);

  // Active Orders
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Reviews
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);

  // Auto-scroll to top on tab switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  // Automated progression simulation:
  // Step active order status message based on index
  const statusMessages: Record<OrderStatus, string> = {
    queued: "Chef is reviewing your spice preferences & heating charcoal logs",
    prepped: "Injecting Kashmiri herbs & olive saffron rubs inside the kitchen",
    grilling: "Searing your grills over raw 450°C wood coals on heavy metal swords",
    sizzling: "Glazing on signature fire sauces & boxing hot inside thermal pouch paper",
    dispatched: "Sprinting to your street on the Fateh Courier moto-bike",
    delivered: "Arrived! Highly aromatic and sizzling box-fresh. Savor the fire-coal flavor!",
  };

  const statusOrderedKeys: OrderStatus[] = ["queued", "prepped", "grilling", "sizzling", "dispatched", "delivered"];

  const handleAdvanceStage = () => {
    if (!activeOrder) return;
    const currentIndex = statusOrderedKeys.indexOf(activeOrder.status);
    if (currentIndex < statusOrderedKeys.length - 1) {
      const nextStatus = statusOrderedKeys[currentIndex + 1];
      setActiveOrder((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          status: nextStatus,
          statusMessage: statusMessages[nextStatus],
        };
      });
    }
  };

  const handleSetStatus = (status: OrderStatus) => {
    if (!activeOrder) return;
    setActiveOrder((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        status,
        statusMessage: statusMessages[status],
      };
    });
  };

  // Automated stage transition (once every 18 seconds)
  useEffect(() => {
    if (!activeOrder || activeOrder.status === "delivered") return;
    const timer = setInterval(() => {
      handleAdvanceStage();
    }, 18000);
    return () => clearInterval(timer);
  }, [activeOrder]);

  // Pricing helper
  const getSingleModifiedPrice = (menuItem: MenuItem, customization: CustomizationOptions) => {
    let base = menuItem.price;
    if (customization.extraCheese) base += 1.50;
    
    const saucePrices: Record<string, number> = {
      "Lebanese Garlic Toum Whip": 0.50,
      "Fateh Fire Glaze Sauce": 0.75,
      "Hickory Apricot Harissa": 0.50,
      "Cooling Cardamom Cucumber Raita": 0.50,
    };

    customization.extraSauces.forEach((sauceName) => {
      const priceModifier = saucePrices[sauceName];
      if (priceModifier) base += priceModifier;
    });

    return base;
  };

  // Add Item to cart
  const handleAddToCart = (menuItem: MenuItem, customization: CustomizationOptions, quantity: number) => {
    const finalItemPrice = getSingleModifiedPrice(menuItem, customization);
    
    // Hash key: differentiating products configured with separate options (e.g. Medium vs. Inferno heat)
    const extraSauceHash = [...customization.extraSauces].sort().join("-");
    const itemHash = `${menuItem.id}-spice-${customization.spicyLevel}-cheese-${customization.extraCheese}-sauce-${extraSauceHash}`;

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((x) => x.id === itemHash && !x.isFreeReward);
      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx] = {
          ...nextCart[existingIdx],
          quantity: nextCart[existingIdx].quantity + quantity,
        };
        return nextCart;
      } else {
        return [
          ...prevCart,
          {
            id: itemHash,
            menuItem,
            quantity,
            customization,
            finalItemPrice,
          },
        ];
      }
    });

    // Alert user
    setIsCartOpen(true);
  };

  // Add Chef AI custom bundle package with 15% discount
  const handleAddComboToCart = (combo: {
    mainName: string;
    mainPrice: number;
    mainDesc: string;
    pairingName: string;
    pairingPrice: number;
    pairingDesc: string;
    spicyLevel: number;
  }) => {
    // We add the primary recommendation and the pairing item to the cart bundle
    const mainItemEquivalent: MenuItem = {
      id: "ai-main-" + Date.now(),
      name: combo.mainName,
      price: combo.mainPrice * 0.85, // 15% bundle discount applied
      description: combo.mainDesc,
      category: "grills",
      spicyLevel: combo.spicyLevel,
      image: "ai_item",
      tags: ["AI Curated"],
      customizable: true,
      calories: 650,
    };

    const pairingEquivalent: MenuItem = {
      id: "ai-pairing-" + Date.now(),
      name: combo.pairingName,
      price: combo.pairingPrice * 0.85, // 15% bundle discount
      description: combo.pairingDesc,
      category: "sides",
      spicyLevel: 0,
      image: "ai_item",
      tags: ["AI Pairing"],
      customizable: false,
      calories: 250,
    };

    const emptyCustomization: CustomizationOptions = {
      spicyLevel: combo.spicyLevel,
      extraCheese: false,
      extraSauces: [],
      specialNotes: "Chef Fateh AI Curated Combos Package",
    };

    setCart((prev) => [
      ...prev,
      {
        id: mainItemEquivalent.id,
        menuItem: mainItemEquivalent,
        quantity: 1,
        customization: emptyCustomization,
        finalItemPrice: mainItemEquivalent.price,
      },
      {
        id: pairingEquivalent.id,
        menuItem: pairingEquivalent,
        quantity: 1,
        customization: { ...emptyCustomization, spicyLevel: 0 },
        finalItemPrice: pairingEquivalent.price,
      },
    ]);

    setIsCartOpen(true);
  };

  // Point Freebie Redemptions
  const handleRedeemFreebie = (menuItem: MenuItem, pointsCost: number) => {
    if (customerPoints < pointsCost) return;

    // Insert free item with price $0
    const rewardHash = `free-reward-${menuItem.id}-${Date.now()}`;
    const emptyCustomization: CustomizationOptions = {
      spicyLevel: 1,
      extraCheese: false,
      extraSauces: [],
      specialNotes: "Claimed using Loyalty Rewards Points balance!",
    };

    setCart((prev) => [
      ...prev,
      {
        id: rewardHash,
        menuItem,
        quantity: 1,
        customization: emptyCustomization,
        finalItemPrice: 0,
        isFreeReward: true,
      },
    ]);

    setIsCartOpen(true);
  };

  // Modify checkout quantity
  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(itemId);
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  // Remove individual item
  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Final Checkout Submission
  const handleCheckoutSubmit = (address: { name: string; phone: string; street: string; suite?: string }) => {
    // Double compute point expenditures and yields
    const totals = cart.reduce(
      (acc, item) => {
        const lineCost = item.finalItemPrice * item.quantity;
        return {
          pointsCost: acc.pointsCost + (item.isFreeReward ? (item.menuItem.rewardsPointsCost || 0) * item.quantity : 0),
          regularAmount: acc.regularAmount + (item.isFreeReward ? 0 : lineCost),
        };
      },
      { pointsCost: 0, regularAmount: 0 }
    );

    const pointsEarnt = Math.floor(totals.regularAmount * 10);
    const pointCostUsed = totals.pointsCost;

    // Create active order tracking instance
    const newOrder: Order = {
      id: "FTG-" + Math.floor(10000 + Math.random() * 90000),
      timestamp: Date.now(),
      items: cart,
      total: totals.regularAmount,
      pointsEarned: pointsEarnt,
      pointsSpent: pointCostUsed,
      status: "queued",
      statusMessage: statusMessages["queued"],
      deliveryAddress: address,
    };

    setUserName(address.name);
    // Update points wallet
    setCustomerPoints((prev) => prev + pointsEarnt - pointCostUsed);
    setActiveOrder(newOrder);
    setCart([]);
    setIsCartOpen(false);
    
    // Switch tab directly to Active Tracker
    setActiveTab("tracker");
  };

  // Customer published feedback reviews
  const handleAddReview = (newReviewDetail: Omit<Review, "id" | "date">) => {
    const published: Review = {
      id: "rev-" + Date.now(),
      date: "Today",
      ...newReviewDetail,
    };
    setReviews((prev) => [published, ...prev]);
    // Reward customer with 50 loyalty points on published opinion reviews
    setCustomerPoints((p) => p + 50);
  };

  // Cart indicators summation
  const cartTotals = cart.reduce(
    (acc, item) => ({
      count: acc.count + item.quantity,
      cost: acc.cost + item.finalItemPrice * item.quantity,
    }),
    { count: 0, cost: 0 }
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans" id="app-root-frame">
      
      {/* Dynamic Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartTotals.count}
        cartTotal={cartTotals.cost}
        onOpenCart={() => setIsCartOpen(true)}
        customerPoints={customerPoints}
        customerName={userName}
      />

      {/* Hero only prints on the primary Menu browse view */}
      {activeTab === "menu" && (
        <Hero
          onOrderNow={() => {
            const el = document.getElementById("menu-browsing-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          onAskChef={() => setActiveTab("chef")}
        />
      )}

      {/* Main tab sections routing */}
      <main className="flex-grow pb-16">
        
        {activeTab === "menu" && (
          <MenuSection
            menuItems={MENU_ITEMS}
            onSelectProduct={(item) => setSelectedProduct(item)}
            customerPoints={customerPoints}
            onRedeemFreebie={handleRedeemFreebie}
          />
        )}

        {activeTab === "chef" && (
          <div className="py-8">
            <ChefFatehAI onAddComboToCart={handleAddComboToCart} />
          </div>
        )}

        {activeTab === "reviews" && (
          <ReviewsSection
            onAddReview={handleAddReview}
            reviews={reviews}
          />
        )}

        {activeTab === "tracker" && (
          <div className="py-8">
            <OrderTracker
              activeOrder={activeOrder}
              onAdvanceStage={handleAdvanceStage}
              onSetStatus={handleSetStatus}
            />
          </div>
        )}

      </main>

      {/* Interactive Customizer Modal */}
      {selectedProduct && (
        <ItemCustomizerModal
          item={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Sliding Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutSubmit}
        customerPoints={customerPoints}
        onRedeemWithPoints={handleRedeemFreebie}
      />

      {/* Foot Footer Credits */}
      <footer className="border-t border-neutral-900 bg-neutral-950 py-8 text-center text-xs text-neutral-600 font-mono">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-neutral-400 font-bold font-display">FATEH GRILL</span> • SIZZLING SEAR MASTERS © 2026
          </div>
          <p className="text-[10px] text-neutral-500">
            Powered by Wood Charcoal (450°C) • Hand Crafted Spiced Delicacies
          </p>
        </div>
      </footer>

    </div>
  );
}
