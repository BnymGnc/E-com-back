import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromBasket, clearBasket, updateQuantity } from "../store/productSlice";
import Footer from "../Components/Footer";

function Basket() {
  const dispatch = useDispatch();
  const basketProducts = useSelector((state) => state.product.basketProducts);

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");

  // 🔹 Yüzdelik indirimi hesapla
 const subtotalWithoutDiscount = basketProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);
const subtotalWithDiscount = basketProducts.reduce((sum, item) => {
  const discountedPrice = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price;
  return sum + discountedPrice * item.quantity;
}, 0);

const totalPrice = subtotalWithDiscount - discount;


  const subtotal = subtotalWithDiscount; // İndirimli toplam

  const handleRemove = (id) => {
    dispatch(removeFromBasket(id));
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      handleRemove(item.id);
    }
  };

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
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
          <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginLeft: "2%", justifyContent:"center", gap:"20px" }}>
            {basketProducts.map((item) => {
              const originalTotal = item.price * item.quantity;
              const discountedTotal =
                item.discount > 0
                  ? item.price * (1 - item.discount / 100) * item.quantity
                  : originalTotal;

              return (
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
                    margin: "10px 15px",
                  }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }}
                  />
                  <h5 style={{ margin: "10px 0 5px 0" }}>{item.name}</h5>

                  {/* 🔹 Fiyat Gösterimi */}
                  <div style={{ marginBottom: "10px" }}>
                    {item.discount > 0 ? (
                      <>
                        {/* Orijinal fiyat (üstte, üstü çizili) */}
                        <div
                          style={{
                            fontSize: "16px",
                            color: "#888",
                            lineHeight: "1.2",
                            textDecoration: "line-through",
                          }}
                        >
                          {originalTotal.toFixed(2)} TL
                        </div>

                        {/* İndirimli fiyat (altta) */}
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: "600",
                            color: "#222",
                            lineHeight: "1.2",
                          }}
                        >
                          {discountedTotal.toFixed(2)} TL{" "}
                          <span style={{ fontSize: "13px", color: "green" }}>
                            (%{item.discount} indirim)
                          </span>
                        </div>
                      </>
                    ) : (
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: "600",
                          color: "#222",
                        }}
                      >
                        {originalTotal.toFixed(2)} TL
                      </div>
                    )}
                  </div>

                  {/* Adet Seçici */}
                  <div style={{ display: "flex", alignItems: "center", marginBottom: "5px" }}>
                    <button
                      className="btn btn-outline-secondary"
                      style={{ padding: "3px 10px" }}
                      onClick={() => handleDecrease(item)}
                    >
                      -
                    </button>
                    <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                    <button
                      className="btn btn-outline-secondary"
                      style={{ padding: "3px 10px" }}
                      onClick={() => handleIncrease(item)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn btn-outline-danger"
                    onClick={() => handleRemove(item.id)}
                    style={{ marginBottom: "5px" }}
                  >
                    Ürünü Kaldır
                  </button>
                </div>
              );
            })}
          </div>

          {/* Promo kod alanı */}
          <div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <input
              className="form-control"
              type="text"
              placeholder="Promo kod girin"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              style={{ padding: "5px", width: "315px" }}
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
          <div
  style={{
    marginTop: "20px",
    textAlign: "right",
    padding: "20px",
    backgroundColor: "#f5f5f5",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    marginLeft: "auto",
    marginRight: "0",
  }}
>
  <h5 style={{ fontSize: "14px", textDecoration: "line-through", color: "#888", marginBottom: "5px" }}>
    İndirimsiz Ara Toplam: {subtotalWithoutDiscount.toFixed(2)} TL
  </h5>
  <h5 style={{ fontSize: "14px", marginBottom: "5px" }}>
    İndirimli Ara Toplam: <span style={{ fontWeight: "600" }}>{subtotalWithDiscount.toFixed(2)} TL</span>
  </h5>
  {discount > 0 && (
    <h5 style={{ fontSize: "14px", color: "green", marginBottom: "5px" }}>
      Kupon İndirimi: -{discount.toFixed(2)} TL
    </h5>
  )}
  <h4 style={{ marginTop: "10px", marginBottom: "15px", fontSize: "18px" }}>
    Toplam: <span style={{ fontWeight: "700", color: "#222" }}>{totalPrice.toFixed(2)} TL</span>
  </h4>
  <button
    className="btn btn-secondary"
    onClick={handlePurchase}
    style={{ width: "100%", padding: "10px", fontSize: "16px" }}
  >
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