import { Button } from "react-bootstrap";
import { Link } from "react-router";
import type { Producto } from "../../../types/types";

interface ItemProps {
  producto: Producto;
  fila: number;
}

const ItemProducto = ({ producto, fila }: ItemProps) => {
  return (
    <tr>
      <td className="text-center">{fila}</td>
      <td>{producto.nombre}</td>
      <td className="text-end">${producto.precio}</td>
      <td className="text-center">
        <img
          src={producto.imagen}
          className="img-thumbnail"
          alt={producto.nombre}
        ></img>
      </td>
      <td>{producto.categoria}</td>
      <td className="text-center">
        <Link className="me-lg-2 btn btn-warning" to={"/admin/editar"}>
          <i className="bi bi-pencil-square"></i>
        </Link>
        <Button variant="danger">
          <i className="bi bi-trash"></i>
        </Button>
      </td>
    </tr>
  );
};

export default ItemProducto;
