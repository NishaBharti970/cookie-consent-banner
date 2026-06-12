import { useState } from "react";

const purposes = [
  {
    id: "necessary",
    label: "Strictly Necessary",
    description: "Required for the website to function. Cannot be disabled.",
    locked: true,
  },
  {
    id: "analytics",
    label: "Analytics",
    description: "Helps us understand how visitors interact with our website.",
    locked: false,
  },
  {
    id: "marketing",
    label: "Marketing",
    description: "Used to deliver personalised advertisements.",
    locked: false,
  },
  {
    id: "preferences",
    label: "Preferences",
    description: "Remembers your settings and personalisation choices.",
    locked: false,
  },
];

export default function App() {
  const [showBanner, setShowBanner] = useState(true);
  const [showPreferences, setShowPreferences] = useState(false);
  const [consented, setConsented] = useState(false);
  const [toggles, setToggles] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
  });

  function handleAcceptAll() {
    const all = {};
    purposes.forEach((p) => (all[p.id] = true));
    setToggles(all);
    setShowBanner(false);
    setShowPreferences(false);
    setConsented(true);
    localStorage.setItem("consent", JSON.stringify({ ...all, timestamp: new Date().toISOString() }));
  }

  function handleRejectAll() {
    const none = {};
    purposes.forEach((p) => (none[p.id] = p.locked));
    setToggles(none);
    setShowBanner(false);
    setShowPreferences(false);
    setConsented(true);
    localStorage.setItem("consent", JSON.stringify({ ...none, timestamp: new Date().toISOString() }));
  }

  function handleSavePreferences() {
    setShowBanner(false);
    setShowPreferences(false);
    setConsented(true);
    localStorage.setItem("consent", JSON.stringify({ ...toggles, timestamp: new Date().toISOString() }));
  }

  function toggle(id) {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div style={styles.page}>
      {/* Main page content */}
      <div style={styles.content}>
        <h1 style={styles.heading}>🍪 DPDP Cookie Consent Manager</h1>
        <p style={styles.subtext}>
          A React-based Consent Management Platform built for DPDP compliance.
          This project demonstrates consent collection, purpose management, and
          user preference storage — aligned with India's Digital Personal Data
          Protection Act.
        </p>

        {consented && (
          <div style={styles.successBox}>
            ✅ Consent recorded successfully!
            <br />
            <small style={{ color: "#aaa" }}>
              Saved to localStorage:{" "}
              {localStorage.getItem("consent")}
            </small>
            <br />
            <button
              style={styles.smallBtn}
              onClick={() => {
                localStorage.removeItem("consent");
                setConsented(false);
                setShowBanner(true);
                setToggles({ necessary: true, analytics: false, marketing: false, preferences: false });
              }}
            >
              Reset Consent (Demo)
            </button>
          </div>
        )}
      </div>

      {/* Consent Banner */}
      {showBanner && !showPreferences && (
        <div style={styles.banner}>
          <div style={styles.bannerInner}>
            <div style={styles.bannerLeft}>
              <h2 style={styles.bannerTitle}>We value your privacy 🔒</h2>
              <p style={styles.bannerText}>
                We use cookies to enhance your browsing experience, serve
                personalised content, and analyse our traffic. By clicking
                "Accept All", you consent to our use of cookies as per the{" "}
                <strong>DPDP Act 2023</strong>. You may also manage your
                preferences.
              </p>
            </div>
            <div style={styles.bannerButtons}>
              <button style={styles.btnAccept} onClick={handleAcceptAll}>
                Accept All
              </button>
              <button
                style={styles.btnManage}
                onClick={() => setShowPreferences(true)}
              >
                Manage Preferences
              </button>
              <button style={styles.btnReject} onClick={handleRejectAll}>
                Reject All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preferences Panel */}
      {showPreferences && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Manage Cookie Preferences</h2>
            <p style={styles.modalSubtext}>
              Select which categories of cookies you consent to. Strictly
              necessary cookies cannot be disabled as they are required for the
              site to function.
            </p>
            <div style={styles.purposeList}>
              {purposes.map((p) => (
                <div key={p.id} style={styles.purposeRow}>
                  <div style={styles.purposeInfo}>
                    <span style={styles.purposeLabel}>{p.label}</span>
                    {p.locked && (
                      <span style={styles.lockedBadge}>Always On</span>
                    )}
                    <p style={styles.purposeDesc}>{p.description}</p>
                  </div>
                  <div
                    style={{
                      ...styles.toggleTrack,
                      background: toggles[p.id] ? "#4f46e5" : "#555",
                      opacity: p.locked ? 0.5 : 1,
                    }}
                    onClick={() => !p.locked && toggle(p.id)}
                  >
                    <div
                      style={{
                        ...styles.toggleThumb,
                        transform: toggles[p.id]
                          ? "translateX(22px)"
                          : "translateX(2px)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div style={styles.modalButtons}>
              <button style={styles.btnAccept} onClick={handleAcceptAll}>
                Accept All
              </button>
              <button style={styles.btnSave} onClick={handleSavePreferences}>
                Save My Preferences
              </button>
              <button style={styles.btnReject} onClick={handleRejectAll}>
                Reject All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0f172a", color: "#f1f5f9", fontFamily: "Inter, sans-serif", padding: "40px 20px" },
  content: { maxWidth: "700px", margin: "0 auto", textAlign: "center" },
  heading: { fontSize: "2rem", fontWeight: "700", marginBottom: "16px", color: "#a5b4fc" },
  subtext: { fontSize: "1rem", color: "#94a3b8", lineHeight: "1.7" },
  successBox: { marginTop: "30px", background: "#1e293b", border: "1px solid #4f46e5", borderRadius: "12px", padding: "20px", textAlign: "left", fontSize: "0.85rem", color: "#94a3b8", lineHeight: "1.8" },
  smallBtn: { marginTop: "12px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: "6px", padding: "8px 16px", cursor: "pointer", fontSize: "0.8rem" },
  banner: { position: "fixed", bottom: 0, left: 0, right: 0, background: "#1e293b", borderTop: "1px solid #334155", padding: "20px 30px", zIndex: 1000 },
  bannerInner: { maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" },
  bannerLeft: { flex: 1 },
  bannerTitle: { fontSize: "1.1rem", fontWeight: "700", marginBottom: "6px", color: "#e2e8f0" },
  bannerText: { fontSize: "0.85rem", color: "#94a3b8", lineHeight: "1.6" },
  bannerButtons: { display: "flex", flexDirection: "column", gap: "8px", minWidth: "180px" },
  btnAccept: { background: "#4f46e5", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", fontWeight: "600", fontSize: "0.9rem" },
  btnManage: { background: "transparent", color: "#a5b4fc", border: "1px solid #4f46e5", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", fontWeight: "600", fontSize: "0.9rem" },
  btnReject: { background: "transparent", color: "#94a3b8", border: "1px solid #475569", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", fontSize: "0.9rem" },
  btnSave: { background: "#059669", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", cursor: "pointer", fontWeight: "600", fontSize: "0.9rem" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" },
  modal: { background: "#1e293b", borderRadius: "16px", padding: "32px", maxWidth: "560px", width: "100%", border: "1px solid #334155" },
  modalTitle: { fontSize: "1.3rem", fontWeight: "700", marginBottom: "8px", color: "#e2e8f0" },
  modalSubtext: { fontSize: "0.85rem", color: "#94a3b8", marginBottom: "24px", lineHeight: "1.6" },
  purposeList: { display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" },
  purposeRow: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0f172a", borderRadius: "10px", padding: "14px 16px", gap: "16px" },
  purposeInfo: { flex: 1 },
  purposeLabel: { fontWeight: "600", fontSize: "0.95rem", color: "#e2e8f0" },
  lockedBadge: { marginLeft: "8px", background: "#334155", color: "#94a3b8", fontSize: "0.7rem", padding: "2px 8px", borderRadius: "20px" },
  purposeDesc: { fontSize: "0.8rem", color: "#64748b", marginTop: "4px" },
  toggleTrack: { width: "46px", height: "24px", borderRadius: "999px", cursor: "pointer", position: "relative", transition: "background 0.3s", flexShrink: 0 },
  toggleThumb: { position: "absolute", top: "2px", width: "20px", height: "20px", background: "#fff", borderRadius: "50%", transition: "transform 0.3s" },
  modalButtons: { display: "flex", gap: "10px", flexWrap: "wrap" },
};