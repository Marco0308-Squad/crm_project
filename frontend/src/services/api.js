const API_URL = "http://127.0.0.1:5000";

export const getCustomers = async () => {
  const res = await fetch(`${API_URL}/customers`);
  return res.json();
};

export const addCustomer = async (data) => {
  return fetch(`${API_URL}/add-customer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};
