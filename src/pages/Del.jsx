import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../App.css";
import { productsApi } from "../api/products";

const ListaKomponens = ({ elem, onDelete, deleting }) => {
  return (
    <li>
      <h1>Törlésre ítélt termék:</h1>

      <span className="product-name">Név: {elem.name}</span>
      <br />
      <span className="product-price">Ár: {elem.price}</span>
      <br />

      <form onSubmit={onDelete}>
        <input
          type="submit"
          className="btn btn-danger bi bi-trash3 me-2"
          style={{ textDecoration: "none", color: "black" }}
          value={deleting ? "Törlés..." : "Törlés"}
          disabled={deleting}
        />

        <span className="btn btn-warning me-2">
          <Link
            to="/"
            style={{ textDecoration: "none", color: "black" }}
          >
            <i className="bi bi-arrow-left"></i> Vissza
          </Link>
        </span>
      </form>
    </li>
  );
};

export const Del = () => {
  const [adat, setAdat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  const { productId: id } = useParams();
  const navigate = useNavigate();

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

  const onDelete = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      setDeleting(true);
      await productsApi.remove(id);
      navigate("/");
    } catch (err) {
      console.error("Hiba a törlésnél:", err);
      setError("Nem sikerült törölni a terméket.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="container">
      <div className="row m-5 p-5 border">
        {loading && <p>Betöltés...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && adat && (
          <ListaKomponens elem={adat} onDelete={onDelete} deleting={deleting} />
        )}
      </div>
    </div>
  );
};

export default Del;
