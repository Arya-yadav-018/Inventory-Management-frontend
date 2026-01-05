
import React, { useEffect, useState } from 'react'
import axios from "axios";

const Products = () => {

   const[products , setProducts] = useState([]);
   const[editingId , setEditingId] = useState(null);
   const [formData , setFormData] = useState({
        productname : '',
        description: '',
        quantity: '',
         expiryDate: '',
         price: '',
        vendor: ''
   });

   const API = import.meta.env.VITE_BACKEND_URL;

    //fetch all prodcuts
    const fetchProducts = async()=>{
         try{
            const res = await axios.get(`${API}/api/v1/product/getall`)
            setProducts(res.data.products || []);
         }catch(error){
            console.error("Error fetching products:", error);
         }
    };

     useEffect(()=> {
         fetchProducts();
     } , []);


     const handleChange = (e) => {
          setFormData({...formData , [e.target.name]: e.target.value});
     };

     // Submit form for add/update
     const handleSubmit = async(e) => {
      e.preventDefault();
      try{
         if(editingId){
            await axios.put(`${API}/api/v1/product/${editingId}`, formData)
         }else{
           await axios.post(`${API}/api/v1/product/add`, formData);
         }
         setFormData({
        productname: '',
        description: '',
        quantity: '',
        expiryDate: '',
        price: '',
        vendor: ''
      });
       setEditingId(null);
      fetchProducts();
      }catch (error) {
      console.error("Error saving product:", error);
    }    
     };

     const handleEdit = (product) => {
          setFormData({
             productname : product.productname,
             description: product.description,
            quantity: product.quantity,
            expiryDate: product.expiryDate.split('T')[0], // format date for input
            price: product.price,
            vendor : product.vendor
          });
          setEditingId(product._id);          
     }

     // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/api/v1/product/delete/${id}`);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };


  return (
   <div className="ml-64 p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>

      {/* Add / Update Product Form */}

      <div className='bg-white p-6 rounded-xl shadow-lg w-full md:w-1/3'>
        <h3 className="text-lg font-semibold mb-4">{editingId ? "update Product" : "Add Product"}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type='text'
            name='productname'
            value={FormData.productname}
            onChange={handleChange}
            placeholder='Product Name'
            className='border p-2 rounded w-full'
          />
          <input
            type='text'
            name='description'
            value={FormData.description}
            onChange={handleChange}
            placeholder='Description'
            className='border p-2 rounded w-full'
          />
          <input
            type='number'
            name='quantity'
            value={FormData.quantity}
            onChange={handleChange}
            placeholder='Quantity'
            className='border p-2 rounded w-full'
          />
          <input
            type='date'
            name='expiryDate'
            value={FormData.expiryDate}
            onChange={handleChange}
            className='border p-2 rounded w-full'
          />
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            name="vendor"
            value={formData.vendor}
            onChange={handleChange}
            placeholder="Vendor ID"
            className="border p-2 rounded w-full"
            required
          />

          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded w-full">
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>
       
       <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-2/3">
        <h3 className="text-lg font-semibold mb-4">Products List</h3>
        {products.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <ul className="space-y-3">
            {products.map((product) => (
              <li key={product._id} className="border rounded p-3 hover:bg-gray-50 flex justify-between items-center">
                <div>
                  <p className="font-bold">{product.productname}</p>
                  <p className="text-sm text-gray-600">{product.description}</p>
                  <p className="text-sm text-gray-600">Qty: {product.quantity}</p>
                  <p className="text-sm text-gray-600">Price: ₹{product.price}</p>
                  <p className="text-sm text-gray-600">Expiry: {new Date(product.expiryDate).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-600">Vendor: {product.vendor?.vendorname || product.vendor}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-3 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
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

export default Products