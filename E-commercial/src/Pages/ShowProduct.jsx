import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { addToBasket } from "../store/productSlice";

function ShowProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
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

  if (!product) return <div>There is no product.</div>;

  const handleBuy = () => {
    dispatch(addToBasket(product));
  };

  return (
    <div style={{ width: "97%", margin: "1.5% 1.5%", display: "inline-flex" }}>
      <img
        src={product.imageUrl || product.image || "https://via.placeholder.com/300x200"}
        alt={product.name}
        style={{ width: "40%", height: "50%", borderRadius: "3%", objectFit: "cover" }}
      />
      <div style={{ marginLeft: "3%", width: "60%", display: "flex", flexDirection: "column" }}>
        <h3>{product.name}</h3>
        <hr />
        <p>{product.description}</p>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto" }}>
          <p style={{ fontSize: "22px" }}>{product.price} TL</p>
          <button
            className="btn btn-secondary btn-sml"
            style={{ padding: "0.1% 1.7%", marginRight: "15px", height: "40px" }}
            onClick={handleBuy}
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowProduct;

