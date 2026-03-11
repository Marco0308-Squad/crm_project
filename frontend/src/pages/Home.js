import { useState } from "react";
import Navbar from "../components/Navbar";
import "./Home.css";

export default function Home() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [animate, setAnimate] = useState(false);

  const addCustomer = () => {
    if (!form.name || !form.email || !form.phone) return;

    setAnimate(true);
    setTimeout(() => {
      setCustomers([...customers, form]);
      setForm({ name: "", email: "", phone: "" });
      setAnimate(false);
    }, 400);
  };

  return (
    <div className="home">
      <Navbar />

      <h1>WELCOME TO CRM</h1>
      <p className="tagline">Manage customers and grow your business</p>

      <div className={`count ${animate ? "fade" : ""}`}>
        Total Customers: {customers.length}
      </div>

      <div className="form">
        <input placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <input placeholder="Phone" value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })} />

        <button onClick={addCustomer}>Add Customer</button>
      </div>

      <div className="list">
        {customers.map((c, i) => (
          <div key={i} className="card">
            {c.name} | {c.email} | {c.phone}
          </div>
        ))}
      </div>
    </div>
  );
}