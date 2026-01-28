import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";
import { productsApi } from "../api/products";

export const New = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("A név megadása kötelező.");
      return;
    }
    if (price === "" || isNaN(Number(price))) {
      setError("Az árnak számnak kell lennie.");
      return;
    }

    try {
      setSaving(true);

      await productsApi.create({
        name: name.trim(),
        price: Number(price),
      });

      navigate("/");
    } catch (err) {
      console.error("Hiba az adatok mentése közben:", err);
      setError("Nem sikerült elmenteni a terméket.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-5 content bg-whitesmoke text-center">
      <h2>Új termék</h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div className="form-group row pb-3">
          <label htmlFor="name" className="form-label">
            Név
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            value={price}
            onChange={(e) => setPrice(e.target.value)}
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

export default New;
