import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUserLogin } from '../store/userSlice';

function Login({ setIsLoggedIn, setUserName }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  async function Signin(e) {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post("http://127.0.0.1:5000/login", { email, password });

      // Token ve role bilgisi localStorage'a
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);

      // Redux store'a inputtan gelen email'i gönderiyoruz
      dispatch(setUserLogin({ email }));

      setIsLoggedIn(true);
      setUserName(res.data.name);

      // Role göre yönlendirme
      if (res.data.role === "admin") navigate("/admin");
      else navigate("/"); // normal kullanıcı anasayfaya
    } catch (err) {
      if (err.response && err.response.status === 401) setMessage("Invalid email or password");
      else setMessage("Login failed. Please try again.");
    }
  }

  return (
    <div>
      <div
        className="Log-Container mt-5"
        style={{ textAlign: 'center', margin: 'auto', maxWidth: '550px' }}>
        <h2 style={{ marginBottom: "25px" }}>Login Page!</h2>

        <form onSubmit={Signin}>
          <div className="row mb-4">
            <label htmlFor="inputEmail" className="col-sm-2 col-form-label">
              Email
            </label>
            <div className="col-sm-10">
              <input
                type="email"
                className="form-control"
                value={email}
                style={{ width: "400px" }}
                onChange={e => setEmail(e.target.value)}
                id="inputEmail"
                required
              />
            </div>
          </div>

          <div className="row mb-3">
            <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
              Password
            </label>
            <div className="col-sm-10">
              <input
                type="password"
                className="form-control"
                value={password}
                style={{ width: "400px" }}
                onChange={e => setPassword(e.target.value)}
                id="inputPassword"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <a
              href="http://localhost:5173/register"
              style={{ fontSize: 'small', color: 'rgb(47, 47, 158)', textDecoration: 'none' }}>
              Not a user? Sign up.
            </a>
          </div>

          {message && <p style={{ color: 'red' }}>{message}</p>}

          <button type="submit" className="btn btn-secondary">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
