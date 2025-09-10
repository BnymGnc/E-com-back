import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

function DeleteCategory() {
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/category/getall", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu kategoriyi silmek istediğinize emin misiniz?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/category/delete/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCategories(categories.filter(cat => cat.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (id, name) => {
    setEditingId(id);
    setEditValue(name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveEdit = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:5000/category/edit/${id}`, { name: editValue }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCategories(categories.map(cat => (cat.id === id ? { ...cat, name: editValue } : cat)));
      cancelEdit();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="container mt-" >
       <div  style={{textAlign:"center"}}><h3 style={{margin:"30px 0px"}}>Category Edit</h3></div>
      <div className="d-flex flex-wrap gap-2">
        {categories.map(cat => (
          <div
            key={cat.id}
            className="d-flex justify-content-between align-items-center p-2 border rounded"
            style={{ width: "400px",marginLeft:"15px"  }}
          >
            <div style={{ flexGrow: 1 }}>
              {editingId === cat.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  style={{ width: "100%" }}
                />
              ) : (
                <span>{cat.name}</span>
              )}
            </div>
            <div>
              {editingId === cat.id ? (
                <>
                  <FaSave style={{ cursor: "pointer", marginRight: "10px", color: "green" }} onClick={() => saveEdit(cat.id)} />
                  <FaTimes style={{ cursor: "pointer", color: "gray" }} onClick={cancelEdit} />
                </>
              ) : (
                <>
                  <FaEdit style={{ cursor: "pointer", marginRight: "10px" }} onClick={() => startEdit(cat.id, cat.name)} />
                  <FaTrash style={{ cursor: "pointer", color: "red" }} onClick={() => handleDelete(cat.id)} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeleteCategory;
