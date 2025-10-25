import React from "react";
import { useFetch } from "./hook/useFetch";
import "./App.css";

function App() {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) return <h2 className="loading">Loading...</h2>;
  if (error) return <h2 className="error">Error: {error}</h2>;

  return (
    <div className="container">
      <h1>Product List</h1>
      <div className="grid">
        {data?.slice(0, 50).map((item) => (
          <div key={item.id} className="card">
            <img src={item.images[0]} alt={item.title} />
            <h3 className="title">{item.title}</h3>
            <p className="price">${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
