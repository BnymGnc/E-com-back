import React, { useState } from 'react';
import axios from 'axios';
import "../Css/AddCategory.css";

function AddCategory() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const addCategory = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post('http://127.0.0.1:5000/category/add', {
        name,
      });
      if (res.status === 200 || res.status === 201) {
        setMessage('Category added successfully!');
        setName('');
      } else {
        setMessage('Failed to add category.');
      }
    } catch {
      setMessage('Error occurred while adding category.');
    }
  };

  return (
    <div
        className="Log-Container mt-5"
        style={{ textAlign: 'center', margin: 'auto', maxWidth: '400px' }}
      >
      <form className="Product-form " onSubmit={addCategory}>
        <h2>Add Category</h2>
        <input
          className='form-control'
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{marginBottom:"10px"}}
        />
        <button type="submit" className='btn btn-secondary'>Add</button>
        {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
      </form>
    </div>
  );
}

export default AddCategory;
