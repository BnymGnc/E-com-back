import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import "../Css/AddProduct.css";

function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState(0);
  const [categoryid, setCategoryid] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:5000/category/getall');
        setCategories(res.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

const addingProduct = async (e) => {
  e.preventDefault();
  setMessage('');
  try {
    const res = await axios.post('http://127.0.0.1:5000/product/add', {
      name,
      price: parseFloat(price),
      discount: parseFloat(discount) || 0,
      description,
      imageUrl,
      category_id: categoryid
    });

    if (res.status === 200 || res.status === 201) {
      setMessage('Product added successfully!');
      setName('');
      setPrice('');
      setDiscount(0);
      setCategoryid('');
      setDescription('');
      setImageUrl('');
    } else {
      setMessage('Adding failed.');
    }
  } catch (err) {
    console.error("Backend Error:", err.response?.data || err.message);
    setMessage('Adding error: ' + (err.response?.data?.error || ''));
  }
};

  return (
    <>
      <div
        className="Log-Container mt-5"
        style={{ textAlign: 'center', margin: 'auto', maxWidth: '400px' }}
      >
        <form className="Product-form" onSubmit={addingProduct}>
          <h2>Add Product</h2>
          <input
            className='form-control'
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{marginBottom:"10px"}}
          />
          <input
            className='form-control'
            type="number"
            placeholder="Price"
            value={price}
            onChange={e => setPrice(e.target.value)}
            style={{marginBottom:"10px"}}
            required
          />
          <input
            className='form-control'
            type="number"
            placeholder="Discount"
            value={discount}
            onChange={e => setDiscount(e.target.value)}
            style={{marginBottom:"10px"}}
            required
          />
          <select
            className="form-select" 
            aria-label="Default select example"
            value={categoryid}
            style={{marginBottom:"10px"}}
            onChange={e => setCategoryid(e.target.value)}
            required
          >
            <option value="" >Select Category</option>
            {categories.map(e => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
          <input 
            className='form-control'
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            style={{marginBottom:"10px"}}
            required
          />
          <input 
            className='form-control'
            type="text"
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            style={{marginBottom:"10px"}}
          />
          <button type="submit" className="btn btn-secondary">Add</button>
          {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
        </form>
      </div>
    </>
  );
}

export default AddProduct;
