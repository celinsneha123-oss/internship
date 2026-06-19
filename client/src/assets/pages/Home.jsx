import { useEffect, useState } from "react";
import { PacmanLoader } from "react-spinners";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

function Home() {
  const [loading, setLoading] =
    useState(true);

  const [products] = useState([
    {
      _id: "6a33b1ecaa3924657772a3c1",
      name: "Boat Rockers",
      price: 5799,
      description: "32 Ohm",
      category: "Headphone",
      stock: 56,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      _id: "6a33b711aa3924657772a483",
      name: "HP Pavilion",
      price: 60000,
      description: "Intel Core i5",
      category: "Laptop",
      stock: 40,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
    {
      _id: "6a33b74faa3924657772a48b",
      name: "Redmi Note 8 Pro",
      price: 16000,
      description: "MediaTek Dimensity",
      category: "Mobile",
      stock: 30,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    },
    {
      _id: "6a33b89baa3924657772a4c6",
      name: "MI TV",
      price: 59999,
      description: "45 Inch HD",
      category: "Television",
      stock: 57,
      image:
        "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500",
    },
    {
      _id: "6a33b8d0aa3924657772a4cb",
      name: "Sandisk Pen Drive",
      price: 899,
      description: "16 GB",
      category: "Storage",
      stock: 989,
      image:
        "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?w=500",
    },
    {
      _id: "6a33b91daa3924657772a4d2",
      name: "iPad",
      price: 158890,
      description: "10 Inch, 16GB RAM",
      category: "Tablet",
      stock: 38,
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
    },
  ]);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <PacmanLoader
          color="#2563eb"
          size={30}
        />

        <h2>Loading Products...</h2>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Electronic Store</h1>

        <p>
          Latest Electronics &
          Accessories
        </p>
      </div>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Home;