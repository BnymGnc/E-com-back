import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

function DeleteProduct() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState({ name: "", price: "", discount: 0 });

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/product/getall", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/product/delete/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (prod) => {
    setEditingId(prod.id);
    setEditValue({ name: prod.name, price: prod.price, discount: prod.discount || 0 });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue({ name: "", price: "", discount: 0 });
  };

  const saveEdit = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:5000/product/edit/${id}`, editValue, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setProducts(products.map(p => (p.id === id ? { ...p, ...editValue } : p)));
      cancelEdit();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mt-4" style={{ marginBottom: "50px" }}>
      <div style={{ textAlign: "center" }}>
        <h3 style={{ margin: "30px 0" }}>Product Edit</h3>
      </div>
      <div className="d-flex flex-wrap gap-2">
        {products.map(prod => (
          <div
            key={prod.id}
            className="d-flex justify-content-between align-items-center p-2 border rounded"
            style={{ width: "400px", flexWrap: "wrap", marginLeft: "15px" }}
          >
            <div style={{ flexGrow: 1, display: "flex", gap: "5px", flexWrap: "wrap" }}>
              {editingId === prod.id ? (
                <>
                  <input
                    type="text"
                    value={editValue.name}
                    onChange={(e) => setEditValue({ ...editValue, name: e.target.value })}
                    placeholder="Name"
                    style={{ width: "120px" }}
                  />
                  <input
                    type="number"
                    value={editValue.price}
                    onChange={(e) => setEditValue({ ...editValue, price: e.target.value })}
                    placeholder="Price"
                    style={{ width: "80px" }}
                  />
                  <input
                    type="number"
                    value={editValue.discount}
                    onChange={(e) => setEditValue({ ...editValue, discount: e.target.value })}
                    placeholder="Discount"
                    style={{ width: "80px" }}
                  />
                </>
              ) : (
                <span>{prod.name} - {prod.price} TL {prod.discount > 0 && `(Discount: ${prod.discount}%)`}</span>
              )}
            </div>
            <div>
              {editingId === prod.id ? (
                <>
                  <FaSave style={{ cursor: "pointer", marginRight: "10px", color: "green" }} onClick={() => saveEdit(prod.id)} />
                  <FaTimes style={{ cursor: "pointer", color: "gray" }} onClick={cancelEdit} />
                </>
              ) : (
                <>
                  <FaEdit style={{ cursor: "pointer", marginRight: "10px" }} onClick={() => startEdit(prod)} />
                  <FaTrash style={{ cursor: "pointer", color: "red" }} onClick={() => handleDelete(prod.id)} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeleteProduct;
