import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { logout } from '../store/userSlice';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const email = useSelector(state => state.user.email);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    if (!email) return;

    const fetchUser = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:5000/user/getall');
        const foundUser = res.data.find(u => u.email === email);
        if (foundUser) {
          setUser(foundUser);
          setFormData({ name: foundUser.name, email: foundUser.email, password: '' });
        } else {
          setMessage('User not found');
        }
      } catch (err) {
        console.error(err);
        setMessage('Could not load user data');
      }
    };

    fetchUser();
  }, [email]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Backend'e sadece password girilmişse gönder
      const payload = { name: formData.name, email: formData.email };
      if (formData.password.trim() !== '') payload.password = formData.password;

      const res = await axios.put(`http://127.0.0.1:5000/user/edit/${user.id}`, payload);
      setUser(res.data);
      setEditing(false);
      setFormData({ name: res.data.name, email: res.data.email, password: '' });
      setMessage('Profile updated successfully.');
    } catch (err) {
      console.error(err);
      setMessage('Update failed.');
    }
  };
  
const handleDelete = async () => {
  if (!window.confirm('Are you sure you want to delete your profile?')) return;
  try {
    await axios.delete(`http://127.0.0.1:5000/user/delete/${user.id}`);
    dispatch(logout());  // Redux güncelle
    localStorage.clear(); // token, name, role sil
    navigate('/login');  // login sayfasına yönlendir
  } catch (err) {
    console.error(err);
    setMessage('Delete failed.');
  }
};


  if (!user) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div style={{
      maxWidth: '600px',
      margin: '50px auto',
      padding: '30px',
      boxShadow: '0 0 15px rgba(0,0,0,0.2)',
      borderRadius: '10px',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '25px', color: '#333' }}>Profile</h2>

      {message && <p style={{ color: 'green', textAlign: 'center' }}>{message}</p>}

      {!editing ? (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
            <button
              style={{
                padding: '8px 15px',
                borderRadius: '5px',
                border: 'none',
                backgroundColor: '#198754',
                color: 'white',
                cursor: 'pointer'
              }}
              onClick={() => setEditing(true)}
            >
              Edit
            </button>
            <button
              style={{
                padding: '8px 15px',
                borderRadius: '5px',
                border: 'none',
                backgroundColor: '#dc3545',
                color: 'white',
                cursor: 'pointer'
              }}
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label>Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <div>
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              placeholder="Leave blank to keep current password"
              style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <button
              type="submit"
              style={{
                padding: '8px 15px',
                borderRadius: '5px',
                border: 'none',
                backgroundColor: '#198754',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              style={{
                padding: '8px 15px',
                borderRadius: '5px',
                border: 'none',
                backgroundColor: '#6c757d',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default Profile;
