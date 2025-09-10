import React, { useState } from 'react';
import axios from 'axios';

function AddRole() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const addRole = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post('http://127.0.0.1:5000/role/add', { name });
      if (res.status === 200 || res.status === 201) {
        setMessage('Role added successfully!');
        setName('');
      } else {
        setMessage('Failed to add role.');
      }
    } catch (error) {
      console.error(error);
      setMessage('Error occurred while adding role.');
    }
  };

  return (
    <div
      className="Log-Container mt-5"
      style={{ textAlign: 'center', margin: 'auto', maxWidth: '400px' }}
    >
      <form className="Product-form" onSubmit={addRole}>
        <h2>Add Role</h2>
        <input
          className='form-control'
          type="text"
          placeholder="Role Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginBottom: "10px" }}
        />
        <button type="submit" className='btn btn-secondary'>Add</button>
        {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
      </form>
    </div>
  );
}

export default AddRole;
