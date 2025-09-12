import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToBasket, setSearchTerm } from "../store/productSlice";
import Footer from "../Components/Footer";
import { useNavigate } from "react-router-dom";

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sliderProducts, setSliderProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchTerm = useSelector(state => state.product.searchTerm);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/category/getall", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setCategories(res.data);
      } catch (error) {
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/product/getall", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        let filtered = res.data;

        if (selectedCategory !== "all") {
          filtered = filtered.filter(
            (product) => product.category === selectedCategory
          );
        }

        if (searchTerm && searchTerm.trim() !== "") {
          filtered = filtered.filter((product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }

        setProducts(filtered);

        if (res.data.length >= 3) {
          const randomProducts = [...res.data]
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
          setSliderProducts(randomProducts);
        } else {
          setSliderProducts(res.data);
        }
      } catch (error) {
        setProducts([]);
      }
    };
    fetchProducts();
  }, [searchTerm, selectedCategory]);

  const handleBuy = (product) => {
    dispatch(addToBasket(product));
    
  };

  const handleCategoryClick = (catName) => {
    setSelectedCategory(catName);
    dispatch(setSearchTerm(""));
  };

  const handleNext = () =>
    setCurrentSlide((prev) => (prev + 1) % sliderProducts.length);
  const handlePrev = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + sliderProducts.length) % sliderProducts.length
    );

  return (
    <>
      <div
        className="container-fluid row mt-3"
        style={{ padding: "0px 0px", marginLeft: "2%", width: "96%" }}
      >
        {sliderProducts.length > 0 && (
          <div
            style={{
              position: "relative",
              marginLeft: "22%",
              marginBottom: "30px",
              borderRadius: "8px",
              marginTop: "30px",
              width: "56%",
             
            }}
          >
            <img
              className="card-img-top"
              src={sliderProducts[currentSlide].imageUrl}
              alt="slider"
              style={{
                marginLeft: "5%",
                width: "90%",
                height: "300px",
                borderRadius: "3%",
                objectFit: "cover",
                marginBottom: "20px",
              }}
            />
           <div
  style={{
    position: "absolute",
    width: "20%",
    bottom: "-19px",
    left: "50%",            
    transform: "translateX(-50%)", 
    backgroundColor: "rgba(0,0,0,0.5)",
    color: "white",
    padding: "6px 12px",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "600",
    maxWidth: "70%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    textAlign: "center",     // yazıyı kutu içinde ortala
    boxShadow: "1px 1px 5px rgba(0,0,0,0.3)",
  }}
>
  {sliderProducts[currentSlide].name}
</div>

            <button
              onClick={handlePrev}
              style={{
                position: "absolute",
                top: "50%",
                left: "5px",
                background: "transparent",
                border: "none",
                color: "#6c757d",
                fontSize: "28px",
                cursor: "pointer",
              }}
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={handleNext}
              style={{
                position: "absolute",
                top: "50%",
                right: "10px",
                background: "transparent",
                border: "none",
                color: "#6c757d",
                fontSize: "28px",
                cursor: "pointer",
              }}
            >
              <FaChevronRight />
            </button>
          </div>
        )}

        <div
          style={{
            width: "96%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            margin: "0 auto 20px auto",
            justifyContent: "center",
  
          }}
        >
          <button
            className={`btn ${
              selectedCategory === "all" ? "btn-secondary" : "btn-light"
            } m-1`}
            onClick={() => handleCategoryClick("all")}
          >
            Tüm Kategoriler
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`btn ${
                selectedCategory === cat.name ? "btn-secondary" : "btn-light"
              } m-1`}
              onClick={() => handleCategoryClick(cat.name)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <hr style={{ width: "97%" }} />
<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center", // ortala
    gap: "20px",
    width: "95%",
    margin: "0 auto",
  }}
>
  {products.map((product) => (
  <div
    className="mb-3"
    key={product.id}
    style={{
      flex: "0 0 calc(10% - 20px)", 
      margin: "10px",
      minWidth: "220px",
      boxSizing: "border-box",
    }}
  >
    <div className="card" style={{ width: "100%" }}>
      <a
        href={`http://localhost:5173/product/${product.id}`}
        className="Hyper-link"
        style={{
          display: "inline",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        <img
          src={product.imageUrl}
          className="card-img-top"
          alt={product.name}
          style={{
            width: "100%",
            height: "200px",
            borderRadius: "3%",
            objectFit: "cover",
          }}
        />
      </a>
      <div className="card-body">
        <h5
          className="card-title"
          style={{
            textAlign: "center",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis", // product name fazla uzun olursa ...
          }}
        >
          {product.name}
        </h5>
        <p
          className="card-text"
          style={{
            maxHeight: "30px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            fontSize: "11px",
          }}
        >
          {product.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Fiyat kutusu sabit yükseklikte */}
          <div
            style={{
              textAlign: "center",
              minWidth: "60px",
              height: "60px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {product.discount > 0 ? (
              <>
                <div
                  style={{
                    fontSize: "12px",
                    textDecoration: "line-through",
                    color: "gray",
                    lineHeight: "1.2",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis", // üstü çizili fiyat kısalırsa ...
                  }}
                >
                  {product.price} TL
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    maxWidth:"90px",
                    lineHeight: "1.2",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis", // indirimli fiyat kısalırsa ...
                  }}
                >
                  {(product.price * (1 - product.discount / 100)).toFixed(2)} TL
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "green",
                    fontWeight: "500",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis", // % indirim kısalırsa ...
                  }}
                >
                  %{product.discount} indirim
                </div>
              </>
            ) : (
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis", // fiyat kısalırsa ...
                }}
              >
                {product.price} TL
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            <button
              className="btn btn-secondary btn-sml"
              onClick={() => {
                handleBuy(product);
                navigate("/product/" + product.id);
              }}
            >
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
))}

</div>


      </div>

      <div
        style={{
          width: "71%",
          position: "relative",
          margin: "30px 0",
          borderRadius: "8px",
          height: "160px",
          overflow: "hidden",
          marginLeft:"14.5%",
          marginBottom:"50px"
        }}
      >
        <div
          style={{
            backgroundImage:
              "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbZBJhjUeltWl-Gp22Jc8mXcAhq2MuSodylA&s')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 1,
          }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 3,
            color: "white",
            fontWeight: "bold",
            fontSize: "28px",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textShadow: "2px 2px 4px rgba(0, 0, 0)",
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            padding: "0 20px",
            textAlign: "center",
          }}
        >
          Gift10
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Shop;
