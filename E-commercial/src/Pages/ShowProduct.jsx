import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { addToBasket } from "../store/productSlice";

function ShowProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:5000/product/get/${id}`);
        if (res.data) setProduct(res.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  if (!product) return <div style={{ textAlign: 'center', marginTop: '50px' }}>There is no product.</div>;

  const handleBuy = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToBasket(product));
    }
    setMessage(`${quantity} adet ürün sepete eklendi!`);
    setQuantity(1); 
    setTimeout(() => setMessage(''), 3000);
  };

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '30px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          padding: '30px',
          width: '95%',
          maxWidth: '1300px',
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0px 6px 20px rgba(0,0,0,0.1)',
        }}
      >
        {/* Ürün Görseli */}
        <div style={{ flex: '1 1 400px', textAlign: 'center' }}>
          <img
            src={product.imageUrl || product.image || "https://via.placeholder.com/400x300"}
            alt={product.name}
            style={{
              width: '100%',
              maxWidth: '500px',
              maxHeight: '400px',
              height: 'auto',
              borderRadius: '10px',
              objectFit: 'cover',
              boxShadow: '0px 4px 15px rgba(0,0,0,0.1)',
            }}
          />
        </div>

        <div
          style={{
            flex: '1 1 400px',
            marginLeft: '40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h2 style={{ marginBottom: '10px' }}>{product.name}</h2>
            <hr style={{ margin: '10px 0' }} />
            <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.5' }}>{product.description}</p>
          </div>

          {/* Fiyat ve Buton */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '20px',
            }}
          >
            {/* Fiyat solda */}
            <div style={{ textAlign: 'left', minWidth: '80px' }}>
              {product.discount > 0 ? (
                <>
                  <div
                    style={{
                      fontSize: '16px',
                      textDecoration: 'line-through',
                      color: '#888',
                      lineHeight: '1.2',
                    }}
                  >
                    {product.price.toFixed(2)} TL
                  </div>
                  <div
                    style={{
                      fontSize: '26px',
                      fontWeight: '600',
                      color: '#222',
                      lineHeight: '1.2',
                    }}
                  >
                    {(product.price - product.discount).toFixed(2)} TL
                  </div>
                </>
              ) : (
                <div
                  style={{
                    fontSize: '26px',
                    fontWeight: '600',
                    color: '#222',
                  }}
                >
                  {product.price.toFixed(2)} TL
                </div>
              )}
            </div>

            {/* Miktar + Buton sağda */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '5px' }}>
                <button
                  onClick={decrement}
                  style={{
                    padding: '8px 12px',
                    border: 'none',
                    background: '#eee',
                    cursor: 'pointer',
                    borderTopLeftRadius: '5px',
                    borderBottomLeftRadius: '5px',
                    fontSize: '18px',
                  }}
                >
                  -
                </button>
                <span style={{ padding: '8px 12px', fontSize: '16px', minWidth: '30px', textAlign: 'center' }}>{quantity}</span>
                <button
                  onClick={increment}
                  style={{
                    padding: '8px 12px',
                    border: 'none',
                    background: '#eee',
                    cursor: 'pointer',
                    borderTopRightRadius: '5px',
                    borderBottomRightRadius: '5px',
                    fontSize: '18px',
                  }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleBuy}
                className="btn btn-secondary"
                style={{
                  marginLeft: '10px',
                  padding: '10px 25px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Buy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mesaj Divi ShowProduct dışında */}
      {message && (
        <div
          style={{
            marginTop: '20px',
            color: '#005bea',
            fontWeight: '500',
            fontSize: '16px',
            textAlign: 'center',
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default ShowProduct;
