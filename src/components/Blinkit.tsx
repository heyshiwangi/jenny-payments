import { useMemo, useState } from "react";
import {
  bkCategories,
  bkDairy,
  bkDeals,
  bkSnacks,
  bkVeggies,
  Product,
} from "@/data/jennyData";

type CartItem = {
  name: string;
  price: number;
  emoji: string;
  qty: number;
};

type Cart = Record<string, CartItem>;

type BlinkitProps = {
  onCheckout(result: { code: string; saving: number; desc: string }): void;
};

export function Blinkit({ onCheckout }: BlinkitProps) {
  const [cart, setCart] = useState<Cart>({});
  const [activeCat, setActiveCat] = useState(0);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);

  const count = useMemo(
    () => Object.values(cart).reduce((sum, v) => sum + v.qty, 0),
    [cart],
  );
  const total = useMemo(
    () => Object.values(cart).reduce((sum, v) => sum + v.qty * v.price, 0),
    [cart],
  );

  const { code, saving, desc } = getBestOffer(total);

  function addItem(id: string, prod: Product) {
    setCart((prev) => {
      const existing = prev[id];
      const qty = (existing?.qty ?? 0) + 1;
      return {
        ...prev,
        [id]: {
          name: prod.name,
          price: prod.price,
          emoji: prod.e,
          qty,
        },
      };
    });
  }

  function removeItem(id: string) {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.qty - 1;
      if (nextQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...existing, qty: nextQty } };
    });
  }

  function renderQtyControls(id: string, prod: Product) {
    const item = cart[id];
    const qty = item?.qty ?? 0;
    if (!qty) {
      return (
        <button
          type="button"
          className="bk-add-btn"
          onClick={() => addItem(id, prod)}
        >
          ADD
        </button>
      );
    }
    return (
      <div className="bk-qty-ctrl">
        <button
          type="button"
          className="bk-qty-btn"
          onClick={() => removeItem(id)}
        >
          −
        </button>
        <span className="bk-qty-num">{qty}</span>
        <button
          type="button"
          className="bk-qty-btn"
          onClick={() => addItem(id, prod)}
        >
          +
        </button>
      </div>
    );
  }

  function renderProductGrid(items: Product[], prefix: string) {
    return items.map((p, i) => {
      const id = `${prefix}-${i}`;
      return (
        <div
          key={id}
          className="bk-prod"
        >
          {p.disc && (
            <div className="bk-disc-badge">{p.disc} OFF</div>
          )}
          <div className="bk-del-tag">8 min</div>
          <div className="bk-prod-img-wrap">
            <span className="bk-prod-emoji">{p.e}</span>
          </div>
          <div className="bk-prod-name">{p.name}</div>
          <div className="bk-prod-size">{p.size}</div>
          <div className="bk-prod-bottom">
            <div>
              <span className="bk-prod-price">₹{p.price}</span>
              <span className="bk-prod-mrp">₹{p.mrp}</span>
            </div>
            <div className="qty-wrap">
              {renderQtyControls(id, p)}
            </div>
          </div>
        </div>
      );
    });
  }

  function handleCheckoutClick() {
    if (!total) return;
    setCheckoutStep(1);
    setCheckoutOpen(true);
  }

  return (
    <div
      id="page-blinkit"
      className="page"
    >
      {/* Top bar */}
      <div className="bk-topbar">
        <div className="bk-topbar-inner">
          <div className="bk-logo-wrap">
            <span className="bk-logo-bolt">⚡</span>
            <span className="bk-logo-text">blinkit</span>
          </div>
          <div className="bk-delivery-pill">
            <div>
              <div className="bk-delivery-time">8 minutes</div>
            </div>
            <div className="bk-delivery-addr">
              <strong>Home</strong>
              Indiranagar, Bengaluru
            </div>
          </div>
          <div className="bk-search-bar">
            <span style={{ fontSize: 16, color: "#aaa" }}>🔍</span>
            <input
              className="bk-search-input"
              placeholder='Search "atta"'
            />
          </div>
          <div className="bk-right-actions">
            <button className="bk-login-btn">Login</button>
            {count > 0 && (
              <button
                className="bk-cart-btn"
                onClick={handleCheckoutClick}
              >
                <span className="bk-cart-count">{count}</span>
                My Cart
                <span
                  style={{ fontWeight: 400, opacity: 0.8 }}
                >
                  ₹{total}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category strip */}
      <div className="bk-cats">
        <div className="bk-cats-inner">
          {bkCategories.map((c, idx) => (
            <div
              key={c.name}
              className={`bk-cat ${
                idx === activeCat ? "active" : ""
              }`}
              onClick={() => setActiveCat(idx)}
            >
              <div className="bk-cat-img">{c.icon}</div>
              <div className="bk-cat-name">{c.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="bk-content">
        {/* Sidebar */}
        <div className="bk-sidebar">
          {bkCategories.map((c, idx) => (
            <div
              key={c.name}
              className={`bk-side-item ${
                idx === 0 ? "active" : ""
              }`}
            >
              <span>{c.icon}</span>
              {c.name}
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div className="bk-main">
          {/* Promo banner */}
          <div className="bk-promo">
            <div className="bk-promo-inner">
              <div className="bk-promo-text">
                <h2>Groceries in 8 minutes</h2>
                <p>
                  India&apos;s fastest delivery. 40+ minute ETA? Not
                  here.
                </p>
                <span className="bk-promo-badge">
                  FREE DELIVERY on first order
                </span>
              </div>
              <div className="bk-promo-emoji">🛒</div>
            </div>
          </div>

          <div style={{ padding: "20px 0 0" }}>
            <div className="bk-section">
              <div className="bk-sec-head">
                <span className="bk-sec-title">Best Sellers</span>
                <span className="bk-see-all">See all</span>
              </div>
              <div className="bk-prod-grid">
                {renderProductGrid(bkDeals, "d")}
              </div>
            </div>

            <div className="bk-section">
              <div className="bk-sec-head">
                <span className="bk-sec-title">
                  Fresh Vegetables &amp; Fruits
                </span>
                <span className="bk-see-all">See all</span>
              </div>
              <div className="bk-prod-grid">
                {renderProductGrid(bkVeggies, "v")}
              </div>
            </div>

            <div className="bk-section">
              <div className="bk-sec-head">
                <span className="bk-sec-title">
                  Dairy, Bread &amp; Eggs
                </span>
                <span className="bk-see-all">See all</span>
              </div>
              <div className="bk-prod-grid">
                {renderProductGrid(bkDairy, "dr")}
              </div>
            </div>

            <div className="bk-section">
              <div className="bk-sec-head">
                <span className="bk-sec-title">
                  Snacks &amp; Munchies
                </span>
                <span className="bk-see-all">See all</span>
              </div>
              <div className="bk-prod-grid">
                {renderProductGrid(bkSnacks, "sn")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating cart bar */}
      <div
        className={`bk-cart-float ${count > 0 ? "show" : ""}`}
        onClick={handleCheckoutClick}
      >
        <div className="bk-cf-left">
          <div className="bk-cf-box">
            {count} item{count === 1 ? "" : "s"}
          </div>
          <div className="bk-cf-text">View Cart</div>
        </div>
        <div className="bk-cf-right">
          ₹<span>{total}</span>
          <span
            style={{
              opacity: 0.7,
              fontSize: 12,
              fontWeight: 400,
            }}
          >
            →
          </span>
        </div>
      </div>

      {/* Checkout drawer overlay */}
      <div
        className={`checkout-overlay ${
          checkoutOpen ? "show" : ""
        }`}
        onClick={() => setCheckoutOpen(false)}
      >
        <div
          className={`checkout-drawer ${
            checkoutOpen ? "open" : ""
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="co-header">
            <div>
              <div className="co-header-title">
                {checkoutStep === 1 &&
                  "Review Order"}
                {checkoutStep === 2 &&
                  "Jenny is searching..."}
                {checkoutStep === 3 &&
                  "Confirm & Pay"}
              </div>
              <div className="co-header-sub">
                Delivering in 8 minutes ·
                Indiranagar
              </div>
            </div>
            <button
              type="button"
              className="co-close"
              onClick={() => setCheckoutOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="co-body">
            {/* STEP 1: Order summary + Jenny CTA */}
            <div
              className={`co-step ${
                checkoutStep === 1 ? "active" : ""
              }`}
            >
              <div className="co-section">
                <div className="co-section-title">
                  Order Summary
                </div>
                {Object.entries(cart).map(
                  ([id, item]) => (
                    <div
                      key={id}
                      className="co-item"
                    >
                      <div className="co-item-img">
                        {item.emoji}
                      </div>
                      <div className="co-item-name">
                        {item.name}
                      </div>
                      <div className="co-item-qty">
                        ×{item.qty}
                      </div>
                      <div className="co-item-price">
                        ₹{item.qty * item.price}
                      </div>
                    </div>
                  ),
                )}
              </div>

              <div className="co-section">
                <div className="co-section-title">
                  Bill Details
                </div>
                <div className="co-bill-row">
                  <span>Item Total</span>
                  <span>₹{total}</span>
                </div>
                <div className="co-bill-row">
                  <span>Delivery Fee</span>
                  <span style={{ color: "#0c831f" }}>
                    FREE
                  </span>
                </div>
                <div className="co-bill-row">
                  <span>Platform fee</span>
                  <span>₹5</span>
                </div>
                <div className="co-bill-row total">
                  <span>To Pay</span>
                  <span>₹{total + 5}</span>
                </div>
              </div>

              <div className="co-section">
                <div className="co-section-title">
                  Delivering to
                </div>
                <div className="co-addr">
                  <div className="co-addr-icon">
                    🏠
                  </div>
                  <div className="co-addr-text">
                    <strong>Home</strong>
                    3rd Floor, 12th Main Road, HAL
                    2nd Stage, Indiranagar,
                    Bengaluru – 560008
                  </div>
                </div>
              </div>

              <div className="co-section">
                <div className="co-payment-choice">
                  <div className="co-pay-title">
                    Choose Payment Method
                  </div>
                  <div className="co-pay-sub">
                    Select how you&apos;d like
                    to pay
                  </div>

                  {/* Jenny CTA */}
                  <div
                    className="jenny-pay-cta"
                    onClick={() =>
                      setCheckoutStep(2)
                    }
                  >
                    <div className="jenny-cta-top">
                      <pre className="jenny-cta-ascii">
{`╔══════════╗
║ ◉      ◉ ║
║    ▲     ║
║  ╰────╯  ║
╚══════════╝`}
                      </pre>
                      <div className="jenny-cta-info">
                        <div className="jenny-cta-name">
                          Pay with Jenny
                        </div>
                        <div className="jenny-cta-tagline">
                          AI agent · finds &
                          applies best coupon
                          automatically
                        </div>
                      </div>
                    </div>
                    <div className="jenny-saving-preview">
                      <div className="jsp-left">
                        Best offer found for
                        your cart
                      </div>
                      <div>
                        <div
                          className="jsp-amount"
                          id="jspAmount"
                        >
                          ₹{saving}
                        </div>
                        <div
                          className="jsp-code"
                          id="jspCode"
                        >
                          {code} ·
                          auto-applied
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="jenny-cta-btn"
                    >
                      Continue with Jenny ⚡
                    </button>
                  </div>

                  <div className="co-divider">
                    or pay another way
                  </div>

                  <div className="co-pay-option">
                    <div
                      className="co-pay-icon"
                      style={{
                        background: "#f0f4ff",
                      }}
                    >
                      💳
                    </div>
                    <div>
                      <div className="co-pay-name">
                        UPI
                      </div>
                      <div className="co-pay-desc">
                        GPay, PhonePe, Paytm,
                        BHIM
                      </div>
                    </div>
                    <div className="co-pay-arrow">
                      ›
                    </div>
                  </div>
                  <div className="co-pay-option">
                    <div
                      className="co-pay-icon"
                      style={{
                        background: "#fff3f3",
                      }}
                    >
                      🏦
                    </div>
                    <div>
                      <div className="co-pay-name">
                        Credit / Debit Card
                      </div>
                      <div className="co-pay-desc">
                        Visa, Mastercard,
                        RuPay
                      </div>
                    </div>
                    <div className="co-pay-arrow">
                      ›
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2: Jenny scanning (simplified) */}
            <div
              className={`co-step ${
                checkoutStep === 2 ? "active" : ""
              }`}
            >
              <div className="jenny-step">
                <pre className="jenny-step-ascii">
{`  ╔═══════════════╗
  ║  ┌─────────┐  ║
  ║  │ ◈     ◈ │  ║
  ║  │    ▲    │  ║
  ║  │  ≋≋≋≋≋  │  ║
  ║  └─────────┘  ║
  ║  SCANNING...  ║
  ╚═══════════════╝`}
                </pre>
                <div className="jenny-step-title">
                  Jenny is working...
                </div>
                <div className="jenny-step-sub">
                  Scanning coupon databases,
                  card offers & loyalty
                  points for your cart
                </div>
                <div className="scan-log">
                  <div className="scan-log-line">
                    <div className="scan-dot" />
                    <span>
                      Intercepting checkout...
                    </span>
                  </div>
                  <div className="scan-log-line">
                    <div className="scan-dot" />
                    <span>
                      Cart total: ₹{total}
                    </span>
                  </div>
                  <div className="scan-log-line">
                    <div className="scan-dot" />
                    <span>
                      Winner: {code} → save ₹
                      {saving}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  className="jenny-pay-final-btn"
                  style={{
                    marginTop: 20,
                  }}
                  onClick={() =>
                    setCheckoutStep(3)
                  }
                >
                  View savings →
                </button>
              </div>
            </div>

            {/* STEP 3: final bill + pay */}
            <div
              className={`co-step ${
                checkoutStep === 3 ? "active" : ""
              }`}
            >
              <div className="jenny-step">
                <pre className="jenny-step-ascii">
{`  ╔═══════════════╗
  ║  ┌─────────┐  ║
  ║  │ ★     ★ │  ║
  ║  │    ▲    │  ║
  ║  │  ╰▽▽▽╯  │  ║
  ║  └─────────┘  ║
  ║  FOUND ONE!   ║
  ╚═══════════════╝`}
                </pre>
                <div className="jenny-step-title">
                  Best deal found.
                </div>
                <div className="jenny-step-sub">
                  Jenny saved you ₹{saving} on
                  this order.
                </div>
                <div className="coupon-found-card">
                  <div className="cf-icon">
                    🎟️
                  </div>
                  <div className="cf-code">
                    {code}
                  </div>
                  <div className="cf-saving">
                    ₹{saving} off
                  </div>
                  <div className="cf-desc">
                    {desc}
                  </div>
                </div>
                <button
                  type="button"
                  className="jenny-pay-final-btn"
                  onClick={() => {
                    onCheckout({
                      code,
                      saving,
                      desc,
                    });
                    setCheckoutOpen(false);
                    setCart({});
                  }}
                >
                  Pay ₹{total + 5 - saving} —
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getBestOffer(total: number) {
  if (total >= 699) {
    return {
      code: "BLK100",
      saving: 100,
      desc: "₹100 off on orders above ₹699. Applied automatically by Jenny.",
    };
  }
  if (total >= 399) {
    return {
      code: "BLKNEW",
      saving: 69,
      desc: "₹69 off on orders above ₹399. Applied automatically by Jenny.",
    };
  }
  const saving = Math.round(total * 0.1);
  return {
    code: "HDFC10",
    saving,
    desc: "10% off with HDFC card. Applied automatically.",
  };
}

