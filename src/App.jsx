import { useState } from "react";
import { QRCode } from "react-qr-code";
import axios from "axios";

export default function App() {
  const [step, setStep] = useState("PAY"); // PAY | VERIFY | DONE
  const amount = 5;

  const upi = `upi://pay?pa=wateratm@upi&pn=Smart Water ATM&am=${amount}&cu=INR`;

  const verifyPayment = async () => {
    setStep("VERIFY");
    try {
      await axios.post("http://localhost:8080/api/payment/verify", { amount });
      await axios.post("http://localhost:8080/api/water/dispense");
      setStep("DONE");
    } catch {
      alert("Payment not verified");
      setStep("PAY");
    }
  };

  return (
    <div style={ui.screen}>
      <div style={ui.panel}>
        <header style={ui.header}>
          💧 SMART WATER ATM
        </header>

        {step === "PAY" && (
          <>
            <p style={ui.text}>Pay ₹{amount} to get 1 Litre</p>

            <div style={ui.qrWrap}>
              <QRCode value={upi} size={200} />
            </div>

            <button style={ui.primaryBtn} onClick={verifyPayment}>
              I HAVE PAID
            </button>

            <p style={ui.hint}>Scan using GPay / PhonePe / Paytm</p>
          </>
        )}

        {step === "VERIFY" && (
          <div style={ui.status}>
            <h2>🔍 Verifying Payment</h2>
            <p>Please wait…</p>
          </div>
        )}

        {step === "DONE" && (
          <div style={ui.status}>
            <h2 style={{ color: "#2ecc71" }}>✅ Payment Successful</h2>
            <p>🚰 Water Dispensing…</p>
          </div>
        )}

        <footer style={ui.footer}>
          Powered by Digital India 🇮🇳
        </footer>
      </div>
    </div>
  );
}

const ui = {
  screen: {
    height: "100vh",
    width: "100vw",
    background: "linear-gradient(160deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, Roboto, sans-serif"
  },
  panel: {
    width: 360,
    background: "#ffffff",
    borderRadius: 18,
    padding: 24,
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
    textAlign: "center"
  },
  header: {
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: 1,
    color: "#0077ff",
    marginBottom: 15
  },
  text: {
    fontSize: 15,
    color: "#444",
    marginBottom: 15
  },
  qrWrap: {
    background: "#f5f8fc",
    padding: 14,
    borderRadius: 14,
    display: "inline-block",
    marginBottom: 18
  },
  primaryBtn: {
    width: "100%",
    padding: 14,
    background: "#0077ff",
    border: "none",
    borderRadius: 12,
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer"
  },
  hint: {
    fontSize: 12,
    color: "#777",
    marginTop: 10
  },
  status: {
    padding: 40
  },
  footer: {
    marginTop: 25,
    fontSize: 11,
    color: "#999"
  }
};
