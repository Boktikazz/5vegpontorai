import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";
import { productsApi } from "../api/products";

export const New = () => {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (id === "" || isNaN(Number(id))) {
      setError("Az ID megadása kötelező és számnak kell lennie.");
      return;
    }

    if (!name.trim()) {
      setError("A név megadása kötelező.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Érvényes email címet adj meg.");
      return;
    }

    try {
      setSaving(true);

      await productsApi.create({
        id: Number(id),
        name: name.trim(),
        email: email.trim(),
      });

      navigate("/");
    } catch (err) {
      console.error("Hiba az adatok mentése közben:", err);
      setError("Nem sikerült elmenteni az adatokat.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-5 content bg-whitesmoke text-center">
      <h2>Új adat felvétele</h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div className="form-group row pb-3">
          <label htmlFor="id" className="form-label">ID</label>
          <input
            type="number"
            className="form-control"
            id="id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            disabled={saving}
          />
        </div>

        <div className="form-group row pb-3">
          <label htmlFor="name" className="form-label">Név</label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={saving}
          />
        </div>

        <div className="form-group row pb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
