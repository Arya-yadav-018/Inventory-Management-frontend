import React, { useState } from 'react'
import { useEffect } from 'react';
import axios from "axios";

const Users = () => {

  const [users , setUsers] = useState([]);
  
   useEffect(()=> {
      const fetchUsers = async()=>{
          try{
            const API = import.meta.env.VITE_BACKEND_URL;
              const res = await axios.get(`${API}/api/v1/user/users`,{
            headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log("Response:", res);
     
        if (Array.isArray(res.data.users)) {
          setUsers(res.data.users);
        }


     }catch(error){
        console.log('Error fetching' , error)
     }
      };
      fetchUsers();
   }, []);

  return (
     <div className="ml-64 p-6">
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{user.fullname}</td>
                <td className="p-3">{user.email}</td>
                <td
                  className={`p-3 font-semibold ${
                    user.role === "Admin" ? "text-blue-600" : "text-green-600"
                  }`}
                >
                  {user.role}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Users