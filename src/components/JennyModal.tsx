type JennyModalProps = {
  open: boolean;
  code: string;
  saving: number;
  desc: string;
  fund: number;
  onClose(): void;
};

export function JennyModal({
  open,
  code,
  saving,
  desc,
  fund,
  onClose,
}: JennyModalProps) {
  return (
    <div className={`overlay ${open ? "show" : ""}`}>
      <div className="modal">
        <pre className="modal-ascii">
{`  ╔═══════════════╗
  ║  ┌─────────┐  ║
  ║  │ ★     ★ │  ║
  ║  │    ▲    │  ║
  ║  │  ╰▽▽▽╯  │  ║
  ║  └─────────┘  ║
  ║  ₹ SAVED ₹   ║
  ╚═══════════════╝`}
        </pre>
        <div className="modal-title">Coupon Applied.</div>
        <div className="modal-sub">
          Jenny intercepted your checkout and found a better deal
        </div>
        <div className="modal-code-row">
          <div>
            <div
              style={{
                fontSize: 9,
                color: "var(--gray-4)",
                marginBottom: 4,
                letterSpacing: ".1em",
              }}
            >
              CODE APPLIED
            </div>
            <div className="modal-code">{code}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: 9,
                color: "var(--gray-4)",
                marginBottom: 4,
                letterSpacing: ".1em",
              }}
            >
              YOU SAVED
            </div>
            <div className="modal-saving">₹{saving}</div>
          </div>
        </div>
        <div className="modal-desc">{desc}</div>
        <button
          type="button"
          className="modal-btn"
          onClick={onClose}
        >
          Continue to Payment →
        </button>
        <div className="modal-fund">
          Jenny&apos;s fund:{" "}
          <strong>₹{fund.toLocaleString("en-IN")}</strong> / ₹1,600 &nbsp;·&nbsp;{" "}
          <strong>SHE LIVES ✓</strong>
        </div>
      </div>
    </div>
  );
}

