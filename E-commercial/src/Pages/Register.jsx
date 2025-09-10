import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const addingUser = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://127.0.0.1:5000/user/add', {
        name,
        email,
        password,
        role_id: 2  // user rolü
      });

      if (res.status === 201) {
        setMessage('User added successfully!');
        setName('');
        setEmail('');
        setPassword('');
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage(error.response?.data?.error || 'Adding error');
    }
  };

  return (
    <div style={{ textAlign: 'center', margin: 'auto', maxWidth: '550px' }}>
      <h2 style={{ marginBottom: "25px" }}>Register Page</h2>
      <form onSubmit={addingUser}>

        <div className="row mb-3">
          <label className="col-sm-2 col-form-label">Name</label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              value={name}
              style={{ width: "400px" }}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3">
          <label className="col-sm-2 col-form-label">Email</label>
          <div className="col-sm-10">
            <input
              type="email"
              className="form-control"
              value={email}
              style={{ width: "400px" }}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3">
          <label className="col-sm-2 col-form-label">Password</label>
          <div className="col-sm-10">
            <input
              type="password"
              className="form-control"
              value={password}
              style={{ width: "400px" }}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {message && <p style={{ color: 'red' }}>{message}</p>}

        <button type="submit" className="btn btn-secondary">Register</button>
      </form>
    </div>
  );
}

export default Register;
