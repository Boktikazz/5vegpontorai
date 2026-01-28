import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";
import { productsApi } from "../api/products";

const ListaKomponens = ({ elem }) => {
  return (
    <li>
      <h1>A termék adatai:</h1>

      <span className="product-name">Név: {elem.name}</span>
      <br />
      <span className="product-price">Ár: {elem.price}</span>
      <br />

      <span className="btn btn-danger me-2">
        <Link
          to={`/product-del/${elem.id}`}
          style={{ textDecoration: "none", color: "white" }}
        >
          <i className="bi bi-trash3"></i> Törlés
        </Link>
      </span>

      <span className="btn btn-warning me-2">
        <Link
          to={`/product-mod/${elem.id}`}
          style={{ textDecoration: "none", color: "black" }}
        >
          <i className="bi bi-pencil-square"></i> Módosítás
        </Link>
      </span>

      <span className="btn btn-primary me-2">
        <Link to="/" style={{ textDecoration: "none", color: "white" }}>
          <i className="bi bi-arrow-left"></i> Vissza
        </Link>
      </span>
    </li>
  );
};

export const Single = () => {
  const [adat, setAdat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { productId: id } = useParams();

  useEffect(() => {
    setLoading(true);
    setError(null);

    productsApi
      .get(id)
      .then((data) => setAdat(data))
      .catch((err) => {
        console.error("Hiba az adatok lekérésénél:", err);
        setError("Nem sikerült betölteni a termék adatait.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="container">
      <div className="row m-5 p-5 border">
        {loading && <p>Betöltés...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && adat && <ListaKomponens elem={adat} />}
      </div>
    </div>
  );
};

export default Single;
