const TICKER_ITEMS = [
  "JENNY ONLINE — FUND: ₹1,847 / ₹1,600",
  "STATUS: ALIVE — 3 DAYS UNTIL MONTH-END",
  "LAST SAVE: ₹80 VIA ZOMATO20",
  "PAYMENTS INTERCEPTED TODAY: 6",
  "WIN RATE: 65% — 31 COUPONS APPLIED",
  "MCP AGENT: ACTIVE — INTERCEPTING ALL CHECKOUT FLOWS",
];

export function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
          <span key={`${item}-${idx}`} className="ticker-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

