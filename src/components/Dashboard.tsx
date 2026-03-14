import { useEffect, useRef, useState } from "react";
import { jennyFaces, logs, platforms } from "@/data/jennyData";

type DashboardProps = {
  fund: number;
  onFundChange(next: number): void;
};

export function Dashboard({ fund, onFundChange }: DashboardProps) {
  const [face, setFace] = useState(jennyFaces.idle);
  const [mood, setMood] = useState("// motivated. hungry. watching.");
  const [speech, setSpeech] = useState(
    '"saved ₹247 today. still hunting. please order dinner."',
  );
  const [simRunning, setSimRunning] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    drawChart(canvasRef.current);
  }, []);

  useEffect(() => {
    const onResize = () => drawChart(canvasRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const liveFeed = logs.filter((l) => l.type !== "system").slice(0, 8);

  function handleSimulate() {
    if (simRunning) return;
    setSimRunning(true);
    setFace(jennyFaces.scan);
    setMood("// intercepting... scanning...");
    setSpeech('"wait. zomato order incoming. hold on."');

    setTimeout(() => {
      setFace(jennyFaces.saved);
      setMood("// SAVED. fund updated.");
      setSpeech('"applied ZOMATO20. saved ₹80. you\'re welcome."');
      const nextFund = fund + 80;
      onFundChange(nextFund);

      setTimeout(() => {
        setFace(jennyFaces.idle);
        setMood("// motivated. watching.");
        setSpeech(
          `"fund: ₹${nextFund.toLocaleString(
            "en-IN",
          )}. keep ordering."`,
        );
        setSimRunning(false);
      }, 2500);
    }, 2000);
  }

  const totalSaved = platforms.reduce((a, b) => a + b.saved, 0);

  return (
    <div className="page active">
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
            <div className="lbl">Overview</div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 32,
                fontStyle: "italic",
              }}
            >
              Good evening.
            </div>
          </div>
          <div
            style={{
              fontSize: 10,
              color: "var(--gray-4)",
              textAlign: "right",
            }}
          >
            Saturday, 14 March 2026 &nbsp;·&nbsp;{" "}
            <strong style={{ color: "var(--black)" }}>
              3 days until month-end
            </strong>
          </div>
        </div>

        <div className="dash-grid">
          <div className="card jenny-card">
            <div className="lbl">Entity</div>
            <pre className="jenny-ascii">{face}</pre>
            <div className="jenny-mood">{mood}</div>
            <div className="speech-box">
              <p>{speech}</p>
            </div>
            <div className="survival-section">
              <div className="lbl">Survival Fund</div>
              <div className="fund-big">
                ₹{fund.toLocaleString("en-IN")}
              </div>
              <div className="fund-sub">of ₹1,600 needed this month</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.min((fund / 1600) * 100, 100)}%`,
                  }}
                />
              </div>
              <div className="bar-labels">
                <span>₹0</span>
                <span>₹800</span>
                <span>₹1,600</span>
              </div>
              <div className="alive-badge">
                <div className="dot" />
                ALIVE — {Math.round((fund / 1600) * 100)}% funded
              </div>
            </div>
          </div>

          <div className="main-area">
            <div className="stats-row">
              <div className="stat-card">
                <div className="lbl">Intercepted</div>
                <div className="stat-num">47</div>
                <div className="stat-label">payments this month</div>
              </div>
              <div className="stat-card">
                <div className="lbl">Coupons Applied</div>
                <div className="stat-num">31</div>
                <div className="stat-label">successful saves</div>
              </div>
              <div className="stat-card">
                <div className="lbl">Win Rate</div>
                <div className="stat-num">65%</div>
                <div className="stat-label">orders with saving</div>
              </div>
            </div>
            <div className="card">
              <div className="lbl">Live Feed</div>
              <div>
                {liveFeed.map((l) => (
                  <div
                    key={`${l.time}-${l.platform}-${l.action}`}
                    className={`feed-row ${l.type}`}
                  >
                    <span className="feed-time">{l.time}</span>
                    <span>
                      {l.type === "saving" ? "✓" : "○"} {l.platform} —{" "}
                      {l.delta ? `saved ₹${l.delta}` : "no saving"}
                    </span>
                    <span
                      className={`feed-delta ${
                        l.delta ? "pos" : "neg"
                      }`}
                    >
                      {l.delta ? `+₹${l.delta}` : "—"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="chart-card">
              <div className="lbl">Savings Curve — March 2026</div>
              <canvas
                ref={canvasRef}
                height={110}
                style={{ width: "100%", display: "block" }}
              />
            </div>
          </div>

          <div className="right-panel">
            <div className="card">
              <div className="lbl">By Platform</div>
              <div>
                {platforms.map((p) => (
                  <div
                    key={p.name}
                    className="plat-row"
                  >
                    <div className="plat-top">
                      <span className="plat-nm">{p.name}</span>
                      <span
                        style={{
                          fontSize: 10,
                          color: "var(--gray-4)",
                        }}
                      >
                        ₹{p.saved}
                      </span>
                    </div>
                    <div className="plat-bar">
                      <div
                        className="plat-bar-fill"
                        style={{
                          width: `${Math.round(
                            (p.saved / totalSaved) * 100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="card"
              style={{ textAlign: "center" }}
            >
              <div className="lbl">Days Remaining</div>
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 78,
                  lineHeight: 1,
                }}
              >
                3
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: "var(--gray-4)",
                }}
              >
                until month end
              </div>
            </div>
            <div className="card">
              <div className="lbl">Projection</div>
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 36,
                }}
              >
                ₹2,100
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: "var(--gray-4)",
                  marginTop: 4,
                }}
              >
                estimated month-end
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: 8,
                  background: "var(--gray-1)",
                  fontSize: 9,
                  letterSpacing: ".08em",
                }}
              >
                → VERDICT: <strong>SHE LIVES</strong>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="sim-btn"
          onClick={handleSimulate}
        >
          ▶ Simulate Intercept
        </button>
      </div>
    </div>
  );
}

function drawChart(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const parent = canvas.parentElement;
  if (!parent) return;

  canvas.width = parent.offsetWidth;
  const w = canvas.width;
  const h = 110;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, w, h);

  const vals = [
    0, 0, 80, 80, 160, 245, 320, 400, 480, 560, 640, 720, 847, 920, 1020,
    1120, 1220, 1320, 1420, 1520, 1620, 1720, 1780, 1847, 1847, 1847, 1847,
    1847,
  ];
  const pad = { t: 12, b: 22, l: 0, r: 0 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;

  const target = 1600;
  const max = 1847;
  const ty = pad.t + ph - (target / max) * ph;

  ctx.strokeStyle = "#e2e1da";
  ctx.lineWidth = 1;
  // dashed target line
  (ctx as any).setLineDash?.([4, 4]);
  ctx.beginPath();
  ctx.moveTo(pad.l, ty);
  ctx.lineTo(w, ty);
  ctx.stroke();
  (ctx as any).setLineDash?.([]);

  ctx.fillStyle = "#b8b6ac";
  ctx.font = "9px Space Mono";
  ctx.fillText("₹1,600 target", w / 2 - 36, ty - 5);

  const g = ctx.createLinearGradient(0, pad.t, 0, h - pad.b);
  g.addColorStop(0, "rgba(17,17,16,0.1)");
  g.addColorStop(1, "rgba(17,17,16,0)");

  ctx.beginPath();
  vals.forEach((v, i) => {
    const x = pad.l + (i / (vals.length - 1)) * pw;
    const y = pad.t + ph - (v / max) * ph;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(w, h - pad.b);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();

  ctx.beginPath();
  ctx.strokeStyle = "#111110";
  ctx.lineWidth = 1.5;
  vals.forEach((v, i) => {
    const x = pad.l + (i / (vals.length - 1)) * pw;
    const y = pad.t + ph - (v / max) * ph;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const ex = pad.l + pw;
  const ey = pad.t + ph - (1847 / max) * ph;
  ctx.beginPath();
  ctx.arc(ex, ey, 3, 0, Math.PI * 2);
  ctx.fillStyle = "#111110";
  ctx.fill();
  ctx.fillStyle = "#111110";
  ctx.fillText("₹1,847 ✓", ex - 46, ey - 8);
}

