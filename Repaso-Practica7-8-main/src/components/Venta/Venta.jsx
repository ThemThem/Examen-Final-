import React from "react";
import { Link } from "react-router-dom";

export default function Venta() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>VENTA REALIZADA CON ÉXITO</h1>

      <Link to="/" className="btn btn-success">
        Volver a la página principal
      </Link>
    </div>
  );
}
import Venta from "./Venta/Venta.jsx";