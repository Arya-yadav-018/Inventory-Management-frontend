import axios from 'axios';
import React, { useState , useEffect} from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const PurchaseSummary = () => {

     const [recentOrders, setRecentOrders] = useState([]);
     const [totalAmount, setTotalAmount] = useState(0);
     const [allProducts , setAllProducts] = useState([]);
     const [vendors , setVendors] = useState([]); 
     const [selectedProducts, setSelectedProducts] = useState([{ name: "", quantity: 1 }]);
     const [vendor, setVendor] = useState('');
     const [amount, setAmount] = useState('');
     const [allPurchases, setAllPurchases] = useState([]);
     
    
     useEffect(()=>{
       const API = import.meta.env.VITE_BACKEND_URL;
      
       const fetchData = async() => {
           try{
             // Recent Orders
              const orderRes = await axios.get(`${API}/api/v1/purchase/recent`);
              setRecentOrders(orderRes.data.purchases || []);
             
             // Total Amount
             const totalRes = await axios.get(`${API}/api/v1/purchase/total`);
             setTotalAmount(totalRes.data.totalAmount || 0);
             
              // Fetch vendors
             const vendorRes = await axios.get(`${API}/api/v1/vendor/getvendors`);
             setVendors(vendorRes.data.vendors || []);

             // fetch all products
             const productRes = await axios.get(`${API}/api/v1/product/getall`);
             setAllProducts(productRes.data.products || []);


             //fetch all purchases
             const allPurchaseRes = await axios.get(`${API}/api/v1/purchase/getall`);
             setAllPurchases(allPurchaseRes.data.purchases || []);
             
        } catch (error) {
        console.error("Error fetching purchase data:", error);
      } 
          
       };
       
       fetchData();
     }, []);

        const addProductField = () => {
        setSelectedProducts([...selectedProducts, { name: "", quantity: 1 }]);
     };

    const removeProduct = (index) => {
     setSelectedProducts(selectedProducts.filter((_, i) => i !== index));
     };

  const handleProductNameChange = (index, name) => {
  const newProducts = [...selectedProducts];
  newProducts[index].name = name;
  setSelectedProducts(newProducts);
  
};

   
  const handleProductQuantityChange = (index, quantity) => {
  const newProducts = [...selectedProducts];
  newProducts[index].quantity = quantity;
  setSelectedProducts(newProducts);
};
     

     
     const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const API = import.meta.env.VITE_BACKEND_URL;
      const res = await axios.post(
        `${API}/api/v1/purchase/add`,
        {
          vendor,
          amount: Number(amount),
         products: selectedProducts.map(prod => ({
        name: prod.name,
        quantity: prod.quantity
      }))
        },
        {
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true
        }
      );

       if (res.data.success) {
      alert("Purchase added successfully!");
      // Reset form if needed
      setVendor("");
      setAmount("");
      setSelectedProducts([{ name: "", quantity: 1 }]);
    } else {
      alert("Failed to add purchase: " + res.data.message);
    }
  } catch (error) {
    console.error("Error adding purchase:", error);
    alert("Something went wrong.");
  }
  };



  return (
   <div className="ml-64 p-6 grid grid-cols-2 gap-6">
  <h2 className="col-span-2 text-2xl font-bold mb-4">Purchase Summary</h2>   

      {/* Total Expenses */}
    <div className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white p-6 rounded-xl shadow-lg">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-semibold">Total Expenses</h3>
      <span className="text-sm bg-white text-purple-600 px-2 py-1 rounded-full">Last 30 days</span>
    </div>
    <p className="text-3xl font-bold mb-2">₹{totalAmount}</p>
    <p className="text-sm">Overview of expenses for the recent month</p>
  </div>


      {/* Recent Orders */}
      <div className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white p-6 rounded-xl shadow-lg">
    <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
    {recentOrders.length ? (
      <ul className="space-y-3">
        {recentOrders.map((order) => (
          <li key={order._id} className="border rounded p-3 hover:bg-gray-50">
            <p className="font-medium">{order.vendor}</p>
            <p className="text-sm text-gray-500">₹{order.amount} on {new Date(order.date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-gray-500">No recent orders found.</p>
    )}
  </div>
      
      {/* Add Purchase Form */}
    <div className="bg-white p-6 rounded-xl shadow-lg">
    <h3 className="text-lg font-semibold mb-4">Add Purchase</h3>
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block mb-1 font-medium">Vendor</label>
        <input type="text" value={vendor} onChange={(e) => setVendor(e.target.value)} placeholder="Enter vendor name" className="border p-2 rounded w-full"/>
      </div>
      <div>
        <label className="block mb-1 font-medium">Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter total amount" className="border p-2 rounded w-full"/>
      </div>
      <div>
        <label className="block mb-1 font-medium">Products</label>
        {selectedProducts.map((prod, index) => (
          <div key={index} className="flex items-center mb-2 space-x-2">
            <input type="text" placeholder="Product name" value={prod.name} onChange={(e) => handleProductNameChange(index, e.target.value)} className="border p-2 rounded w-2/3"/>
            <input type="number" min="1" placeholder="Quantity" value={prod.quantity} onChange={(e) => handleProductQuantityChange(index, Number(e.target.value))} className="border p-2 rounded w-1/3"/>
            <button type="button" onClick={() => removeProduct(index)} className="text-red-500 hover:text-red-700">❌</button>
          </div>
        ))}
        <button type="button" onClick={addProductField} className="bg-gray-200 hover:bg-gray-300 text-black py-1 px-3 rounded">Add Product</button>
      </div>
      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">Add Purchase</button>
    </form>
  </div>

     
     {/* All Purchases */}
<div className="bg-white p-6 rounded-xl shadow-lg col-span-2">
    <h3 className="text-lg font-semibold mb-4">All Purchases</h3>
    {allPurchases.length === 0 ? (
      <p className="text-gray-500">No purchases found.</p>
    ) : (
      <ul className="space-y-4">
        {allPurchases.map((purchase) => (
          <li key={purchase._id} className="border rounded p-3 hover:bg-gray-50">
            <p className="font-medium">{purchase.vendor}</p>
            <p className="text-sm text-gray-500">₹{purchase.amount} on {new Date(purchase.date).toLocaleDateString()}</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              {purchase.products.map((p, index) => (
                <li key={index}>{p.name} - Qty: {p.quantity}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    )}
  </div>

      
    </div>
  )
}

export default PurchaseSummary