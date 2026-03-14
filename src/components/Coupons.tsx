import { useState } from "react";
import { Coupon, coupons as allCoupons } from "@/data/jennyData";

type FilterKey = "all" | "zomato" | "blinkit" | "swiggy" | "zepto" | "others";

export function Coupons() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filtered: Coupon[] =
    filter === "all"
      ? allCoupons
      : allCoupons.filter((c) =>
          filter === "others"
            ? !["zomato", "swiggy", "blinkit", "zepto"].includes(c.platform)
            : c.platform === filter,
        );

  return (
    <div className="page">
      <div className="container">
        <div
          style={{
            marginBottom: 20,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div className="lbl">Arsenal</div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 32,
                fontStyle: "italic",
              }}
            >
              Active Coupons
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: 10,
                color: "var(--gray-4)",
              }}
            >
              Total potential savings
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 36,
              }}
            >
              ₹4,820
            </div>
          </div>
        </div>

        <div className="filter-strip">
          {([
            ["all", "All (23)"],
            ["zomato", "Zomato (6)"],
            ["blinkit", "Blinkit (5)"],
            ["swiggy", "Swiggy (4)"],
            ["zepto", "Zepto (4)"],
            ["others", "Others (4)"],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`fbtn ${filter === key ? "active" : ""}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="coupon-grid">
          {filtered.map((c) => (
            <div
              key={`${c.platform}-${c.code}`}
              className={`coupon-card ${c.featured ? "featured" : ""}`}
            >
              <div className="coupon-top">
                <div className="plat-chip">{c.platform.toUpperCase()}</div>
                {c.badge ? (
                  <div className="badge hot">{c.badge}</div>
                ) : (
                  <div className="badge ok">ACTIVE</div>
                )}
              </div>
              <div className="c-code">{c.code}</div>
              <div className="c-desc">{c.desc}</div>
              <div className="s-bar-wrap">
                <div className="s-label">
                  <span>Success Rate</span>
                  <span>{c.uses}%</span>
                </div>
                <div className="s-bar">
                  <div
                    className="s-bar-fill"
                    style={{ width: `${c.uses}%` }}
                  />
                </div>
              </div>
              <div className="c-foot">
                <div className="c-saving">{c.saving}</div>
                <div className="c-exp">{c.expiry}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

