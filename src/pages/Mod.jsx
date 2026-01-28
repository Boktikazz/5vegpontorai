import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import "../App.css";
import { productsApi } from "../api/products";

export const Mod = () => {
  const navigate = useNavigate();
  const { productId: id } = useParams();

  const [adat, setAdat] = useState({ name: "", price: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    productsApi
      .get(id)
      .then((data) => setAdat({ name: data.name ?? "", price: data.price ?? "" }))
      .catch((err) => {
        console.error("Hiba lekéréskor:", err);
        setError("Nem sikerült betölteni a termék adatait.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setAdat((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (!adat.name.trim()) {
      setError("A név megadása kötelező.");
      return;
    }
    if (adat.price === "" || isNaN(Number(adat.price))) {
      setError("Az árnak számnak kell lennie.");
      return;
    }

    try {
      setSaving(true);

      await productsApi.update(id, {
        name: adat.name.trim(),
        price: Number(adat.price),
      });

      navigate("/");
    } catch (err) {
      console.error("Hiba az adatok mentése közben:", err);
      setError("Nem sikerült elmenteni a módosításokat.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Betöltés...</p>;
  }

  return (
    <div className="p-5 content bg-whitesmoke text-center">
      <h2>Termék módosítása</h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group row pb-3">
          <label htmlFor="name" className="form-label">
            Név
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={adat.name}
            onChange={handleInputChange}
            disabled={saving}
          />
        </div>

        <div className="form-group row pb-3">
          <label htmlFor="price" className="form-label">
            Ár
          </label>
          <input
            type="text"
            className="form-control"
            id="price"
            name="price"
            value={adat.price}
            onChange={handleInputChange}
            disabled={saving}
          />
        </div>

        <button type="submit" className="btn btn-success" disabled={saving}>
          {saving ? "Mentés..." : "Mentés"}
        </button>
        &nbsp;&nbsp;&nbsp;
        <span className="btn btn-warning">
          <Link to="/" style={{ textDecoration: "none", color: "red" }}>
            Vissza
          </Link>
        </span>
      </form>
    </div>
  );
};

export default Mod;
