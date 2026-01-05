import React from 'react'
import { useState , useEffect} from 'react'
import axios from "axios";

const Orders = () => {

   const[orders , setOrders] = useState([]);
   const[editingId , setEditingId] = useState(null);
   const[formData , setFormData] = useState({
        product:'',
        vendor : '',
        quantity: '',
        status : '',
        orderDate : '',
        expectedDeliveryDate : '',
   });

   const API = import.meta.env.VITE_BACKEND_URL;

   //fetch all order
    const fetchOrders = async()=> {
        try{
           const res = await axios.get(`${API}/api/v1/order/getorder`)
           setOrders(res.data.orders || []);
        }catch(error){
          console.error("Error fetching orders:", error);
        }
    };    
    
    useEffect(()=> {
       fetchOrders();
    }, []); 

   // handle form input
   const handleChange = (e) => {
        setFormData({...formData , [e.target.name] : e.target.value});
   };

   // add / update order
   const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
           if(editingId){
              await axios.put(`${API}/api/v1/order/status/${editingId}` , formData);
           }else{
             await axios.post(`${API}/api/v1/order/addorder` , formData);
           }
           setFormData({
               product: "",
               vendor: "",
                quantity: "",
                  status: "",
                  orderDate: "",
                expectedDeliveryDate: "",
           })
           setEditingId(null);
           fetchOrders();
        }catch(error){
          console.error("Error saving order:", error);
        }
   }
     
   const handleEdit = (order) => {
        setFormData({
            product : order.product,
            vendor  : order.vendor,
            quantity: order.quantity,
             status: order.status,
              orderDate: order.orderDate.split("T")[0],
      expectedDeliveryDate: order.expectedDeliveryDate.split("T")[0],
        });
         setEditingId(order._id);
   }

   //delete order
   const handleDelete = async(id)=>{
      try{
        await axios.delete(`${API}/api/v1/order/delete/${id}`);
        fetchOrders();
      }catch(error){
          console.log("Error deleting order:", error)
      }
   };


  return (
    <div className="ml-64 p-6 space-y-6">
    <h1 className="text-2xl font-bold mb-4">Order Management</h1>  

      {/* Add / Update Order Form */}
       <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-1/3">
       <h3 className="text-lg font-semibold mb-4">
         {editingId ? "Update Order" : "Add Order"}
       </h3>
       <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type='text'
          name='product'
          value={formData.product}
          onChange={handleChange}
          placeholder='Product ID'
          className='border p-2 rounded w-full'
        />
        <input
          type="text"
          name="vendor"
          value={formData.vendor}
          onChange={handleChange}
          placeholder="Vendor ID"
          className="border p-2 rounded w-full"
          />
        <input
          type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Quantity"
            className="border p-2 rounded w-full"
        />
         <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Select Status</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <input
            type="date"
            name="orderDate"
            value={formData.orderDate}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="date"
            name="expectedDeliveryDate"
            value={formData.expectedDeliveryDate}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded w-full"
          >
            {editingId ? "Update Order" : "Add Order"}
          </button>
       </form>
       </div>


       {/* Orders List */}
      <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-2/3">
        <h3 className="text-lg font-semibold mb-4">Orders List</h3>
        {orders.length === 0 ? (
          <p className="text-gray-500">No orders found.</p>
        ) : (
          <ul className="space-y-3">
            {orders.map((order) => (
              <li
                key={order}
                className="border rounded p-3 hover:bg-gray-50 flex justify-between items-center"
              >
                <div>
                  <p className="font-bold">
                    Product: {order.product || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Vendor: {order.vendor || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Qty: {order.quantity} | Status:{" "}
                    <span className="font-semibold">{order.status}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Order Date: {new Date(order.orderDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    Expected Delivery:{" "}
                    {new Date(order.expectedDeliveryDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(order)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-3 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(order._id)}
                    className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

     </div>

  )
}

export default Orders