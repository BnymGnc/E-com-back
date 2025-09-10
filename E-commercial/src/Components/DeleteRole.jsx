import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

function DeleteRole() {
  const [roles, setRoles] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const fetchRoles = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/role/getall", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setRoles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu rolü silmek istediğinize emin misiniz?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/role/delete/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setRoles(roles.filter(role => role.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (role) => {
    setEditingId(role.id);
    setEditValue(role.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveEdit = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:5000/role/edit/${id}`, { name: editValue }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setRoles(roles.map(role => (role.id === id ? { ...role, name: editValue } : role)));
      cancelEdit();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  return (
    <div className="container mt-4">
      <div  style={{textAlign:"center"}}><h3 style={{margin:"30px 0px"}}>Role Edit</h3></div>
      
      <div className="d-flex flex-wrap gap-2">
        {roles.map(role => (
          <div
            key={role.id}
            className="d-flex justify-content-between align-items-center p-2 border rounded"
            style={{ width: "400px",marginLeft:"15px"  }}
          >
            <div style={{ flexGrow: 1 }}>
              {editingId === role.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  style={{ width: "100%" }}
                />
              ) : (
                <span >{role.name}</span>
              )}
            </div>
            <div>
              {editingId === role.id ? (
                <>
                  <FaSave style={{ cursor: "pointer", marginRight: "10px", color: "green" }} onClick={() => saveEdit(role.id)} />
                  <FaTimes style={{ cursor: "pointer", color: "gray" }} onClick={cancelEdit} />
                </>
              ) : (
                <>
                  <FaEdit style={{ cursor: "pointer", marginRight: "10px" }} onClick={() => startEdit(role)} />
                  <FaTrash style={{ cursor: "pointer", color: "red" }} onClick={() => handleDelete(role.id)} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeleteRole;
