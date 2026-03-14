type PageKey = "dashboard" | "coupons" | "monitor" | "blinkit";

type NavBarProps = {
  activePage: PageKey;
  onChange(page: PageKey): void;
};

export function NavBar({ activePage, onChange }: NavBarProps) {
  return (
    <nav>
      <div className="nav-logo">
        Jenny
        <span>v0.1 / payment agent</span>
      </div>
      <div className="nav-tabs">
        <button
          className={`nav-tab ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => onChange("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={`nav-tab ${activePage === "coupons" ? "active" : ""}`}
          onClick={() => onChange("coupons")}
        >
          Coupons
        </button>
        <button
          className={`nav-tab ${activePage === "monitor" ? "active" : ""}`}
          onClick={() => onChange("monitor")}
        >
          Monitor
        </button>
        <button
          className={`nav-tab ${activePage === "blinkit" ? "active" : ""}`}
          onClick={() => onChange("blinkit")}
        >
          ⚡ Blinkit Live
        </button>
      </div>
      <div className="status-pill">
        <div className="dot" />
        <span>Intercepting</span>
      </div>
    </nav>
  );
}

export type { PageKey };

