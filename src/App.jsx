// LabChecker.jsx — Research Lab Acceptance Checker
// Neo-Brutalist / Festival Design System
// TODO: Replace hardcoded data with API integration when backend is ready

import { useState } from "react";

// ─────────────────────────────────────────────
// DATA SOURCE — Replace with API call later
// ─────────────────────────────────────────────
const APPLICANTS = [
  { nim: "245150300111001", name: "Andi Pratama",     division: "Artificial Intelligence",    status: "accepted" },
  { nim: "245150300111002", name: "Budi Santoso",     division: "Cybersecurity",               status: "rejected" },
  { nim: "245150300111003", name: "Citra Dewi",       division: "Human-Computer Interaction",  status: "accepted" },
  { nim: "245150300111004", name: "Dian Rahayu",      division: "Data Science",                status: "accepted" },
  { nim: "245150300111005", name: "Eko Firmansyah",   division: "Internet of Things",          status: "rejected" },
  { nim: "245150300111006", name: "Fitri Amalia",     division: "Artificial Intelligence",     status: "accepted" },
  { nim: "245150300111007", name: "Galih Wijaya",     division: "Robotics & Embedded Systems", status: "rejected" },
  { nim: "245150300111008", name: "Hani Kusuma",      division: "Data Science",                status: "accepted" },
  { nim: "245150300111024", name: "Rizky Maulana",    division: "Artificial Intelligence",     status: "accepted" },
];

// ─────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────
const NIM_LENGTH = 15;

// ─────────────────────────────────────────────
// VALIDATE NIM
// ─────────────────────────────────────────────
function validateNIM(nim) {
  if (!nim.trim()) return { valid: false, error: "Please enter your NIM" };
  if (!/^\d+$/.test(nim)) return { valid: false, error: "Invalid NIM format" };
  if (nim.length !== NIM_LENGTH) return { valid: false, error: "Invalid NIM format" };
  return { valid: true, error: null };
}

// ─────────────────────────────────────────────
// LOOKUP LOGIC
// ─────────────────────────────────────────────
function lookup(nim) {
  const record = APPLICANTS.find((a) => a.nim === nim);
  if (!record || record.status !== "accepted") return null;
  return record;
}

// ─────────────────────────────────────────────
// DECORATIVE SVG ELEMENTS
// ─────────────────────────────────────────────
function Starburst({ color = "#22C55E", size = 32, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden="true">
      {[0,30,60,90,120,150].map((deg) => (
        <line key={deg}
          x1="50" y1="5" x2="50" y2="95"
          stroke={color} strokeWidth="8" strokeLinecap="round"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="10" fill={color} />
    </svg>
  );
}

function Asterisk({ color = "#FBBF24", size = 40, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden="true">
      {[0,45,90,135].map((deg) => (
        <line key={deg}
          x1="50" y1="8" x2="50" y2="92"
          stroke={color} strokeWidth="12" strokeLinecap="round"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────
// INPUT FORM COMPONENT
// TODO: Apply design system tokens for spacing/color
// ─────────────────────────────────────────────
function InputForm({ onSubmit }) {
  const [nim, setNim] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit() {
    const { valid, error: err } = validateNIM(nim);
    if (!valid) {
      setError(err);
      return;
    }
    setError(null);
    onSubmit(nim);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSubmit();
  }

  return (
    <div className="input-section">
      <label className="input-label" htmlFor="nim-input">
        STUDENT ID (NIM)
      </label>
      <div className="input-row">
        <input
          id="nim-input"
          className={`nim-input ${error ? "nim-input--error" : ""}`}
          type="text"
          placeholder="e.g. 245150300111024"
          value={nim}
          maxLength={NIM_LENGTH}
          onChange={(e) => { setNim(e.target.value); setError(null); }}
          onKeyDown={handleKeyDown}
          aria-describedby={error ? "nim-error" : undefined}
        />
        <button className="submit-btn" onClick={handleSubmit}>
          CHECK →
        </button>
      </div>
      {error && (
        <p id="nim-error" className="error-msg" role="alert">
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// RESULT CARD COMPONENT
// TODO: Apply design system tokens for card styling
// ─────────────────────────────────────────────
function ResultCard({ result }) {
  if (!result) return null;

  if (result.found === false) {
    return (
      <div className="result-card result-card--not-found" role="status">
        <Asterisk color="#EF4444" size={48} style={{ marginBottom: 12 }} />
        <p className="result-label">RESULT</p>
        <h2 className="result-headline result-headline--red">DATA NOT FOUND</h2>
        <p className="result-sub">This NIM is not registered or was not accepted.</p>
      </div>
    );
  }

  return (
    <div className="result-card result-card--accepted" role="status">
      <Starburst color="#22C55E" size={52} style={{ marginBottom: 12 }} />
      <p className="result-label">RESULT</p>
      <h2 className="result-headline result-headline--green">
        CONGRATULATIONS,<br />{result.name.toUpperCase()}!
      </h2>
      <div className="division-pill">
        <span>{result.division}</span>
      </div>
      <p className="result-sub">
        You have been accepted into the{" "}
        <strong>{result.division}</strong> division.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState(false);

  function handleSubmit(nim) {
    const record = lookup(nim);
    if (record) {
      setResult({ found: true, ...record });
    } else {
      setResult({ found: false });
    }
    setChecked(true);
  }

  return (
    <>
      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Syne:wght@400;600;700;800&display=swap');

        /* TODO: Apply design system — CSS variable tokens */
        :root {
          --clr-bg:       #FFFFFF;
          --clr-green:    #16A34A;
          --clr-green-lt: #DCFCE7;
          --clr-red:      #DC2626;
          --clr-red-lt:   #FEE2E2;
          --clr-blue:     #1D4ED8;
          --clr-yellow:   #FBBF24;
          --clr-black:    #0A0A0A;
          --clr-gray:     #6B7280;
          --clr-border:   #0A0A0A;
          --font-display: 'Anton', Impact, sans-serif;
          --font-body:    'Syne', 'Montserrat', sans-serif;
          --border:       3px solid var(--clr-border);
          --shadow:       5px 5px 0px var(--clr-border);
          --shadow-lg:    8px 8px 0px var(--clr-border);
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: var(--font-body);
          background: var(--clr-bg);
          color: var(--clr-black);
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── HEADER ── */
        .site-header {
          background: var(--clr-black);
          color: #fff;
          padding: 14px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: var(--border);
        }
        .site-header__logo {
          font-family: var(--font-display);
          font-size: 1.1rem;
          letter-spacing: 2px;
          color: var(--clr-yellow);
        }
        .site-header__tag {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 3px;
          color: #9CA3AF;
          text-transform: uppercase;
        }

        /* ── HERO SECTION ── */
        .hero {
          background: #16A34A;
          border-bottom: var(--border);
          padding: 72px 40px 56px;
          position: relative;
          overflow: hidden;
        }
        .hero__deco-top {
          position: absolute;
          top: 20px; right: 60px;
          opacity: 0.55;
          animation: spin 18s linear infinite;
        }
        .hero__deco-bottom {
          position: absolute;
          bottom: 16px; left: 40px;
          opacity: 0.45;
          animation: spin 25s linear infinite reverse;
        }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .hero__eyebrow {
          display: inline-block;
          background: var(--clr-yellow);
          color: var(--clr-black);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
          padding: 5px 14px;
          border: 2px solid var(--clr-black);
          margin-bottom: 20px;
        }
        .hero__title {
          font-family: var(--font-display);
          font-size: clamp(3rem, 10vw, 7rem);
          line-height: 0.93;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: -1px;
          max-width: 900px;
        }
        .hero__title span {
          color: var(--clr-yellow);
          display: block;
        }
        .hero__desc {
          margin-top: 24px;
          font-size: 1rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          max-width: 520px;
          line-height: 1.6;
          letter-spacing: 0.3px;
        }

        /* ── DIVIDER LINE ── */
        .divider {
          height: 3px;
          background: var(--clr-black);
          width: 100%;
        }

        /* ── FORM SECTION ── */
        .form-wrapper {
          padding: 60px 40px;
          max-width: 700px;
          margin: 0 auto;
        }
        .section-label {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: var(--clr-gray);
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-label::after {
          content: '';
          flex: 1;
          height: 2px;
          background: #E5E7EB;
        }
        .input-section { display: flex; flex-direction: column; gap: 0; }
        .input-label {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          color: var(--clr-black);
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        .input-row {
          display: flex;
          gap: 0;
        }
        .nim-input {
          flex: 1;
          font-family: var(--font-body);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--clr-black);
          padding: 16px 20px;
          border: var(--border);
          border-right: none;
          background: #fff;
          outline: none;
          transition: background 0.15s;
          letter-spacing: 1.5px;
        }
        .nim-input:focus { background: #FFFBEB; }
        .nim-input--error { border-color: var(--clr-red); }
        .nim-input::placeholder { color: #D1D5DB; font-weight: 400; letter-spacing: 0.5px; }

        .submit-btn {
          font-family: var(--font-display);
          font-size: 1.05rem;
          letter-spacing: 2px;
          padding: 16px 30px;
          background: var(--clr-black);
          color: #fff;
          border: var(--border);
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          white-space: nowrap;
        }
        .submit-btn:hover { background: var(--clr-blue); }
        .submit-btn:active { transform: translate(2px, 2px); }

        .error-msg {
          margin-top: 10px;
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--clr-red);
          letter-spacing: 0.5px;
        }

        /* ── RESULT CARDS ── */
        .result-wrapper {
          padding: 0 40px 72px;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeUp 0.35s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .result-card {
          border: var(--border);
          padding: 40px 36px;
          position: relative;
          text-align: center;
        }
        .result-card--accepted {
          background: var(--clr-green-lt);
          box-shadow: var(--shadow-lg);
        }
        .result-card--not-found {
          background: var(--clr-red-lt);
          box-shadow: var(--shadow-lg);
        }
        .result-label {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 5px;
          color: var(--clr-gray);
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .result-headline {
          font-family: var(--font-display);
          font-size: clamp(2rem, 6vw, 3.5rem);
          line-height: 1.0;
          text-transform: uppercase;
          letter-spacing: -0.5px;
          margin-bottom: 20px;
        }
        .result-headline--green { color: var(--clr-green); }
        .result-headline--red   { color: var(--clr-red); }

        .division-pill {
          display: inline-block;
          border: 2px solid var(--clr-green);
          border-radius: 999px;
          padding: 6px 22px;
          margin-bottom: 16px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--clr-green);
        }
        .result-sub {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--clr-black);
          line-height: 1.6;
        }

        /* ── FOOTER ── */
        .site-footer {
          background: var(--clr-blue);
          border-top: var(--border);
          padding: 28px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }
        .site-footer__copy {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 2px;
          color: rgba(255,255,255,0.7);
          text-transform: uppercase;
        }
        .site-footer__badge {
          font-family: var(--font-display);
          font-size: 1.4rem;
          letter-spacing: 1px;
          color: var(--clr-yellow);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 600px) {
          .hero { padding: 48px 24px 40px; }
          .form-wrapper, .result-wrapper { padding-left: 24px; padding-right: 24px; }
          .input-row { flex-direction: column; }
          .nim-input { border-right: var(--border); }
          .submit-btn { width: 100%; }
          .site-header { padding: 14px 24px; }
          .site-footer { padding: 24px; }
        }
      `}</style>

      <div className="divider" />

      {/* ── FORM ── */}
      <main>
        <div className="form-wrapper">
          <p className="section-label">01 / Enter Your NIM</p>
          <InputForm onSubmit={handleSubmit} />
        </div>

        {/* ── RESULT ── */}
        {checked && (
          <div className="result-wrapper" key={JSON.stringify(result)}>
            <p className="section-label">02 / Your Result</p>
            <ResultCard result={result} />
          </div>
        )}
      </main>
    </>
  );
}
