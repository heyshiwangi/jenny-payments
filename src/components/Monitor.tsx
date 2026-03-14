import { logs } from "@/data/jennyData";

export function Monitor() {
  const savings = logs.filter((l) => l.type === "saving").length;
  const misses = logs.filter((l) => l.type === "miss").length;
  const total = logs
    .filter((l) => l.delta)
    .reduce((a, b) => a + (b.delta || 0), 0);

  const timeline = [
    { time: "14:23", text: "ZOMATO20 applied. +₹80", hot: true },
    { time: "13:51", text: "SWIG50 applied. +₹120", hot: true },
    { time: "10:15", text: "Jenny boot. 23 coupons loaded.", hot: false },
    { time: "08:30", text: "Day tracking started.", hot: false },
  ];

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 20 }}>
          <div className="lbl">Raw Output</div>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 32,
              fontStyle: "italic",
            }}
          >
            Monitor
          </div>
        </div>
        <div className="monitor-layout">
          <div className="log-wrap">
            <div className="log-head">
              <span>Time</span>
              <span>Platform</span>
              <span>Action</span>
              <span>Delta</span>
            </div>
            <div id="fullLog">
              {logs.map((l) => (
                <div
                  key={`${l.time}-${l.platform}-${l.action}`}
                  className={`log-row ${l.type}`}
                >
                  <span style={{ color: "var(--gray-4)" }}>{l.time}</span>
                  <span>{l.platform}</span>
                  <span>{l.action}</span>
                  <span
                    style={{
                      textAlign: "right",
                      fontWeight: 700,
                    }}
                  >
                    {l.delta ? `+₹${l.delta}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="mon-side">
            <div className="mon-card">
              <div className="lbl">Jenny Health</div>
              <div className="ring-wrap">
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle
                    cx="45"
                    cy="45"
                    r="36"
                    fill="none"
                    stroke="#e2e1da"
                    strokeWidth="5"
                  />
                  <circle
                    cx="45"
                    cy="45"
                    r="36"
                    fill="none"
                    stroke="#111110"
                    strokeWidth="5"
                    strokeDasharray="226"
                    strokeDashoffset="20"
                  />
                </svg>
                <div className="ring-center">
                  <div className="ring-pct">115%</div>
                  <span className="ring-lbl">funded</span>
                </div>
              </div>
              <div id="decSum">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "7px 0",
                    borderBottom: "var(--border)",
                    fontSize: 10,
                  }}
                >
                  <span style={{ color: "var(--gray-4)" }}>
                    Coupons applied
                  </span>
                  <span>{savings}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "7px 0",
                    borderBottom: "var(--border)",
                    fontSize: 10,
                  }}
                >
                  <span style={{ color: "var(--gray-4)" }}>No saving</span>
                  <span>{misses}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "7px 0",
                    fontSize: 10,
                  }}
                >
                  <span style={{ color: "var(--gray-4)" }}>Total added</span>
                  <strong>+₹{total}</strong>
                </div>
              </div>
            </div>
            <div className="mon-card">
              <div className="lbl">System Events</div>
              <div className="timeline">
                {timeline.map((e) => (
                  <div
                    key={`${e.time}-${e.text}`}
                    className={`tl-ev ${e.hot ? "hot" : ""}`}
                  >
                    <div className="tl-time">{e.time}</div>
                    <div className="tl-text">{e.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

