import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../App.css";
import axios from "axios";

const ListaKomponens = ({ elem }) => {
  const navigate = useNavigate();

  return (
    <li>
      <h1>Törlésre ítélt adat:</h1>

      <span className="product-name">ID: {elem.id}</span>
      <br />
      <span className="product-name">Név: {elem.name}</span>
      <br />
      <span className="product-name">Email: {elem.email}</span>
      <br />

      <form
        onSubmit={(event) => {
          event.preventDefault();

          axios
            .delete(`https://localhost:7242/api/Products/${elem.id}`)
            .then(() => navigate("/"))
            .catch((error) => {
              console.error("Hiba a törlésnél: ", error);
            });
        }}
      >
        <input
          type="submit"
          className="btn btn-danger bi bi-trash3 me-2"
          style={{ textDecoration: "none", color: "black" }}
          value="Törlés"
        />
        <span className="btn btn-warning me-2">
          <Link to="/" style={{ textDecoration: "none", color: "black" }}>
            <i className="bi bi-arrow-left"></i> Vissza
          </Link>
        </span>
      </form>
    </li>
  );
};

export const Del = () => {
  const [adat, setAdat] = useState({});
  const params = useParams();
  const id = params.productId;

  useEffect(() => {
    axios
      .get(`https://localhost:7242/api/Products/${id}`)
      .then((res) => setAdat(res.data))
      .catch((error) => console.error("Hiba az adatok lekérésénél:", error));
  }, [id]);

  return (
    <div className="container">
      <div className="row m-5 p-5 border">
        <ListaKomponens elem={adat} />
      </div>
    </div>
  );
};

export default Del;
