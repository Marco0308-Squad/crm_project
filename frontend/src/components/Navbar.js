import logo from "../assets/ld-logo.png";

export default function Navbar() {
  return (
    <div style={{
      position: "absolute",
      top: "20px",
      left: "30px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      zIndex: 5
    }}>
      <img src={logo} alt="LD" width="42" />
      <h3 style={{ fontFamily: "Orbitron", letterSpacing: "2px" }}>
        LD CRM System
      </h3>
    </div>
  );
}