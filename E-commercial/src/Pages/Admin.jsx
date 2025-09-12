import React from 'react';
import AddCategory from '../Components/AddCategory';
import AddProduct from '../Components/AddProduct';
import AddRole from '../Components/AddRole';
import DeleteCategory from '../Components/DeleteCategory';
import DeleteProduct from '../Components/DeleteProduct';
import DeleteRole from '../Components/DeleteRole';

function Admin() {
  const containerStyle = {
    background: '#f5f7fa',
    minHeight: '100vh',
    padding: '30px',
  };

  const sectionStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '30px',
    justifyContent: 'center',
    marginTop: '30px',
  };

  const cardStyle = {
    background: '#fff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
    flex: '1 1 calc(33.333% - 20px)', 
    minWidth: '250px', 
    maxWidth: '400px',
  };

  const titleStyle = {
    textAlign: 'center',
    marginBottom: '30px',
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Admin Panel</h1>

    
      <div style={sectionStyle}>
        <div style={cardStyle}><AddCategory /></div>
        <div style={cardStyle}><AddProduct /></div>
        <div style={cardStyle}><AddRole /></div>
      </div>

   
      <div style={sectionStyle}>
        <div style={cardStyle}><DeleteCategory /></div>
        <div style={cardStyle}><DeleteProduct /></div>
        <div style={cardStyle}><DeleteRole /></div>
      </div>
    </div>
  );
}

export default Admin;
