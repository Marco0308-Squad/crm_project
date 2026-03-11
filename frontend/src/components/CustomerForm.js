import React, { useState } from "react";
import { addCustomer } from "../services/api";

function CustomerForm({ refresh }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [msg, setMsg] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await addCustomer(form);
    setForm({ name: "", email: "", phone: "" });
    setMsg("Customer Added Successfully 🚀");
    refresh();
    setTimeout(() => setMsg(""), 2000);
  };

  return (
    <>
      <form onSubmit={submitHandler}>
        <input placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <button>Add Customer</button>
      </form>

      {msg && <div className="popup">{msg}</div>}
    </>
  );
}

export default CustomerForm;