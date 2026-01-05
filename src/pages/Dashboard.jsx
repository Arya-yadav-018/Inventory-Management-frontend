import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);
 

  const API = import.meta.env.VITE_BACKEND_URL;
  
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/api/v1/product/getall`);
      setProducts(res.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Fetch low stock
  const fetchLowStock = async () => {
    try {
      const res = await axios.get(`${API}/api/v1/product/lowstock`);
      setLowStock(res.data.product || []);
    } catch (error) {
      console.error("Error fetching low stock:", error);
    }
  };

  // Fetch expiring soon
  const fetchExpiring = async () => {
    try {
      const res = await axios.get(`${API}/api/v1/product/expiry`);
      setExpiring(res.data.expiringProducts || []);
    } catch (error) {
      console.error("Error fetching expiring products:", error);
    }
  };

 

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="ml-64 p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>

      {/* Buttons */}
      <div className="flex space-x-4 mb-6">
        <button onClick={fetchLowStock} className="bg-red-500 text-white px-4 py-2 rounded">
          Check Low Stock
        </button>
        <button onClick={fetchExpiring} className="bg-yellow-500 text-white px-4 py-2 rounded">
          Check Expiry
        </button>
      </div>

      {/* Low stock list */}
      {lowStock.length > 0 && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Low Stock Products</h2>
          <ul>
            {lowStock.map((p) => (
              <li key={p._id}>
                {p.productname} (Qty: {p.quantity})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Expiry list */}
      {expiring.length > 0 && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Expiring Soon</h2>
          <ul>
            {expiring.map((p) => (
              <li key={p._id}>
                {p.productname} (Expiry: {new Date(p.expiryDate).toLocaleDateString()})
              </li>
            ))}
          </ul>
        </div>
      )}

      
    </div>
  );
};

export default Products;

