function ProductCard({ product, addToCart }) {
  return (
    <div
      className="product-card"
      style={{
        width: "220px",
        background: "white",
        borderRadius: "16px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "120px",
          height: "120px",
          objectFit: "cover",
          display: "block",
          margin: "0 auto",
          borderRadius: "10px",
        }}
      />

      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <h4>₹{product.price}</h4>

      <button onClick={() => addToCart(product)}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;