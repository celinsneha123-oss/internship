function ProductCard({ product }) {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="card-content">
        <h2>{product.name}</h2>

        <p className="description">
          {product.description}
        </p>

        <p className="category">
          Category: {product.category}
        </p>

        <p className="stock">
          Stock: {product.stock}
        </p>

        <h3 className="price">
          ₹{product.price}
        </h3>

        <button className="buy-btn">
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;