import React, { useEffect, useState } from "react";
import { getCustomers } from "../services/api";
import CustomerForm from "../components/CustomerForm";

function Customers() {
  const [customers, setCustomers] = useState([]);

  const loadCustomers = async () => {
    setCustomers(await getCustomers());
  };

  useEffect(() => { loadCustomers(); }, []);

  return (
    <div className="container">
      <div className="card">
        <h3>Total Customers: {customers.length}</h3>
      </div>

      <div className="card">
        <CustomerForm refresh={loadCustomers} />
      </div>

      <div className="card">
        <ul>
          {customers.map(c => (
            <li key={c.id}>
              {c.name} | {c.email} | {c.phone}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Customers;