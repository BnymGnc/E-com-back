import React, { useState } from 'react';
import axios from 'axios';
import "../css/AddProduct.css"; 

function AddCategory() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const addCategory = async (e) => {
  e.preventDefault();
  setMessage('');
  try {
    const res = await axios.post(
      'http://localhost:5000/category/add',
      { name },
      { headers: { 'Content-Type': 'application/json' } }
    );

    if (res.status === 201) {
      setMessage('Category added successfully!');
      setName('');
    } else {
      setMessage('Failed to add category.');
    }
  } catch (err) {
    console.error(err);
    setMessage('Error occurred while adding category.');
  }
};


  return (
    <div className='AddProduct'>
      <form className="Product-form" onSubmit={addCategory}>
        <h2>Add Category</h2>
        <input
          className='Log-input'
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit" className='Add-button'>Add Category</button>
        {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
      </form>
    </div>
  );
}

export default AddCategory;
