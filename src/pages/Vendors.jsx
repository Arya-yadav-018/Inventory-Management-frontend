import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Vendors = () => {

   const[vendors , setVendors] = useState([]);
   const [editingId, setEditingId] = useState(null);
   const [formData , setFormData] = useState({
        vendorname : '',
        contact : '',
        email  : '',
        address : ''
   });

   const API = import.meta.env.VITE_BACKEND_URL;

   useEffect(()=>{
       fetchVendors();
   } , []);

   const fetchVendors = async()=>{
        try{
            const res = await axios.get(`${API}/api/v1/vendor/getvendors`);
            setVendors(res.data.vendors || []);
        }catch(error){
           console.error("Error fetching vendors:", error);
        }
   };

  const handleChange = (e) => {
     setFormData({...formData , [e.target.name] : e.target.value});
  }

  const handleSubmit = async(e) => {
        e.preventDefault();
       
       try{
          if (editingId) {
        // Update vendor
        await axios.put(`${API}/api/v1/vendor/updatevendor/${editingId}`, formData);
      } else {
        // Add new vendor
        await axios.post(`${API}/api/v1/vendor/addvendor`, formData);
      }
      setFormData({ vendorname: '', contact: '', email: '', address: '' });
      setEditingId(null);
      fetchVendors();
         
       }catch (error) {
      console.error("Error saving vendor:", error);
    } 

  };

  const handleEdit = (vendor) => {
    setFormData({
      vendorname: vendor.vendorname,
      contact: vendor.contact,
      email: vendor.email,
      address: vendor.address
    });

    setEditingId(vendor._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/api/v1/vendor/delete/${id}`);
      fetchVendors();
    } catch (error) {
      console.error("Error deleting vendor:", error);
    }
  };

  return (
    <div className="ml-64 p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Vendor Management</h1> 
       
       {/* Add / Update Vendor Form */}
      <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-1/3">
      <h3 className="text-lg font-semibold mb-4">{editingId ? "Update Vendor" : "Add new Vendor"}</h3>
       <form onSubmit={handleSubmit} className="space-y-4">
        <input 
        type='text' 
        name="vendorname"
        value={formData.vendorname}  
        onChange={handleChange} 
        placeholder='Vendor name' 
        className="border p-2 rounded w-full"

        />
        
        <input
         type='text'
          name="contact"
         value={formData.contact}
         onChange={handleChange}
         placeholder='contact'
         className="border p-2 rounded w-full"
        />

        <input
          type='email'
           name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder='Email'
          className="border p-2 rounded w-full"
        />

        <input
          type='text'
           name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder='Address'
          className="border p-2 rounded w-full"
        />

        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded w-full">
            {editingId ? "Update Vendor" : "Add Vendor"}
          </button> 

       </form>

      </div>

     
       <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-2/3">
        <h3 className="text-lg font-semibold mb-4">Vendor List</h3>
        {vendors.length === 0 ? (
          <p className="text-gray-500">No vendors found.</p>
        ) : (
          <ul className="space-y-3">
            {vendors.map((vendor) => (
              <li key={vendor._id} className="border rounded p-3 hover:bg-gray-50 flex justify-between items-center">
                <div>
                  <p className="font-bold">{vendor.vendorname}</p>
                  <p className="text-sm text-gray-600">📞 {vendor.contact}</p>
                  <p className="text-sm text-gray-600">✉ {vendor.email}</p>
                  <p className="text-sm text-gray-600">📍 {vendor.address}</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleEdit(vendor)} 
                    className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-3 rounded"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(vendor._id)} 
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

export default Vendors