import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import { productsApi } from "../api/products";

const ListaKomponens = ({ elemek }) => {
  return (
    <ol>
      <h1>Termékek adatai:</h1>
      {elemek.map((elem) => (
        <li key={elem.id}>
          <span className="product-name">Név: {elem.name}</span>
          <br />
          <span className="product-price">Ár: {elem.price}</span>
          <br />
          <span className="btn btn-primary">
            <Link
              to={`/product/${elem.id}`}
              style={{ textDecoration: "none", color: "white" }}
            >
              <i className="bi bi-eye"></i> Részletek
            </Link>
          </span>
        </li>
      ))}
    </ol>
  );
};

export const Products = () => {
  const [adatok, setAdatok] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    productsApi
      .list()
      .then((data) => {
        setAdatok(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Hiba az adatok lekérésénél:", err);
        setError("Nem sikerült betölteni az adatokat");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Betöltés...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="container">
      <div className="row m-5 p-5 border">
        <ListaKomponens elemek={adatok} />
      </div>
    </div>
  );
};

export default Products;
