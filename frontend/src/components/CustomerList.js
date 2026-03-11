import React from "react";

function CustomerList({ customers }) {
  return (
    <ul>
      {customers.map((c) => (
        <li key={c.id}>
          {c.name} | {c.email} | {c.phone}
        </li>
      ))}
    </ul>
  );
}

export default CustomerList;
