import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // useNavigate import edildi

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate(); // useNavigate hook'u

  const addingUser = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://127.0.0.1:5000/user/add', {
        name,
        email,
        password,
        role_id: 2
      });

      if (res.status === 201) {
        setMessage('User added successfully!');
        setName('');
        setEmail('');
        setPassword('');
        setTimeout(() => {
          navigate('/login'); // başarılı kayıt sonrası yönlendirme
        }, 1000); // 1 saniye bekletip mesajı göster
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

          <div style={{marginBottom:"20px" }}><a
              href="http://localhost:5173/login"
              style={{ fontSize: 'small', color: 'rgb(47, 47, 158)', textDecoration: 'none' }}>
              Go to Login Page.
            </a>
            </div>

        <button type="submit" className="btn btn-secondary">Register</button>
        {message && <p style={{ color: message.includes('successfully') ? 'green' : 'red' }}>{message}</p>}
      </form>
    </div>
  );
}

export default Register;
