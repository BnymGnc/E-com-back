import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromBasket, clearBasket } from "../store/productSlice";
import Footer from "../Components/Footer";

function Basket() {
  const dispatch = useDispatch();
  const basketProducts = useSelector((state) => state.product.basketProducts);

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");

  const subtotal = basketProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPrice = subtotal - discount;

  const handleRemove = (id) => {
    dispatch(removeFromBasket(id));
  };

  const handlePromoApply = () => {
    if (promoCode.trim().toUpperCase() === "GIFT10") {
      const calculatedDiscount = Math.min(subtotal * 0.1, 5000);
      setDiscount(calculatedDiscount);
      setPromoMessage(`Promo kod uygulandı! ${calculatedDiscount.toFixed(2)} TL indirim.`);
    } else {
      setDiscount(0);
      setPromoMessage("Geçersiz promo kod!");
    }
  };

  const handlePurchase = () => {
    if (basketProducts.length === 0) return;
    alert(`Toplam ${totalPrice.toFixed(2)} TL ödendi!`);
    dispatch(clearBasket());
    setDiscount(0);
    setPromoCode("");
    setPromoMessage("");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: "1 0 auto", padding: "20px" }}>
        <h2>Sepetiniz</h2>

        {basketProducts.length === 0 ? (
          <p>Sepetiniz boş.</p>
        ) : (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginLeft:"2%" }}>
              {basketProducts.map((item) => (
                <div
                  key={item.id}
                  style={{
                    width: "300px",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "10px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#f9f9f9",
                    margin:"10px 15px"
                  }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }}
                  />
                  <h5 style={{ margin: "10px 0 5px 0" }}>{item.name}</h5>
                  <p style={{ margin: "0 0 5px 0", fontSize: "14px", color: "#555" }}>
                    Adet: {item.quantity}
                  </p>
                  <p style={{ margin: "0 0 10px 0", fontWeight: "600" }}>
                    Fiyat: {item.price * item.quantity} TL
                  </p>
                  <button
                    className="btn btn-outline-danger"
                    onClick={() => handleRemove(item.id)}
                    style={{ marginBottom: "5px" }}
                  >
                    Ürünü Kaldır
                  </button>
                </div>
              ))}
            </div>

            {/* Promo kod alanı */}
            <div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <input
               className='form-control'
                type="text"
                placeholder="Promo kod girin"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                style={{ padding: "5px", width: "200px" }}
              />
              <button className="btn btn-secondary" onClick={handlePromoApply}>
                Uygula
              </button>
            </div>
            {promoMessage && (
              <p style={{ textAlign: "right", marginTop: "5px", color: discount > 0 ? "green" : "red" }}>
                {promoMessage}
              </p>
            )}

            {/* Toplam ve satın alma */}
            <div style={{ marginTop: "20px", textAlign: "right" }}>
              <h5 style={{ fontSize: "14px" }}>Ara Toplam: {subtotal.toFixed(2)} TL</h5>
              {discount > 0 && <h5 style={{ fontSize: "14px", color: "green" }}>İndirim: -{discount.toFixed(2)} TL</h5>}
              <h4>Toplam: {totalPrice.toFixed(2)} TL</h4>
              <button className="btn btn-secondary" onClick={handlePurchase}>
                Satın Al
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Basket;
