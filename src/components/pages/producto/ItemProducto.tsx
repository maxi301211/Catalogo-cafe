import { Button } from "react-bootstrap";
import { Link } from "react-router";
import type { Producto } from "../../../types/types";
import Swal from "sweetalert2";

interface ItemProps {
  producto: Producto;
  fila: number;
  borrarProducto: (idProducto: string) => boolean;
}

const ItemProducto = ({ producto, fila, borrarProducto }: ItemProps) => {
  const eliminarProducto = () => {
    Swal.fire({
      title: "¿Estas seguro de eliminar?",
      text: "No se puede revertir este paso posteriormente",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#198754",
      cancelButtonColor: "#dc3545",
      confirmButtonText: "Borrar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        if (borrarProducto(producto.id)) {
          Swal.fire({
            title: "Producto eliminado",
            text: `El producto "${producto.nombre}" ha sido eliminado`,
            icon: "success",
          });
        } else {
          Swal.fire({
            title: "Upss!",
            text: `El producto "${producto.nombre}" no ha podido ser eliminado`,
            icon: "error",
          });
        }
      }
    });
  };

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
        <Link
          className="me-lg-2 btn btn-warning"
          to={"/admin/editar/" + producto.id}
        >
          <i className="bi bi-pencil-square"></i>
        </Link>
        <Button variant="danger" onClick={eliminarProducto}>
          <i className="bi bi-trash"></i>
        </Button>
      </td>
    </tr>
  );
};

export default ItemProducto;
