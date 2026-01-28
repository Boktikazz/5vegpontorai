import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import "../App.css";

const API_URL = "https://itmp.sulla.hu/api/users";

export const Mod = () => {
  const navigate = useNavigate();
  const { productId } = useParams();

  const [adat, setAdat] = useState({
    id: "",
    name: "",
    email: "",
  });

  useEffect(() => {
    axios
      .get(`${API_URL}/${productId}`)
      .then((res) => setAdat(res.data))
      .catch((err) =>
        console.error("Hiba a felhasználó betöltésekor:", err)
      );
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdat((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`${API_URL}/${productId}`, {
        name: adat.name,
        email: adat.email,
      })
      .then(() => navigate("/"))
      .catch((err) =>
        console.error("Hiba módosításkor:", err)
      );
  };

  return (
    <div className="p-5 text-center">
      <h2>Felhasználó módosítása</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group pb-3">
          <label>Név</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={adat.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group pb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={adat.email}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-success">Mentés</button>
        &nbsp;
        <Link to="/" className="btn btn-warning">Vissza</Link>
      </form>
    </div>
  );
};

export default Mod;
