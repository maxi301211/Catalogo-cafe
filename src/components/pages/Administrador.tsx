import { Table, Button } from "react-bootstrap";
import ItemProducto from "./producto/ItemProducto";
import { Link } from "react-router";
import type { Producto } from "../../types/types";
import { productoPrueba } from "../../data/productosPruebas";

interface AdminProps {
  setProductos: React.Dispatch<React.SetStateAction<Producto[]>>;
  productos: Producto[];
  borrarProducto: (idProducto: string) => boolean;
}

const Administrador = ({
  setProductos,
  productos,
  borrarProducto,
}: AdminProps) => {
  const cargarProductoPrueba = () => {
    setProductos(productoPrueba);
  };

  return (
    <section className="container mainSection">
      <div className="d-flex justify-content-between align-items-center mt-5">
        <h1 className="display-4 ">Productos disponibles</h1>
        <div>
          <Link to={"/admin/crear"} className="btn btn-primary me-2">
            <i className="bi bi-file-earmark-plus"></i>
          </Link>
          <Button
            variant="info"
            className="text-light0"
            onClick={cargarProductoPrueba}
          >
            <i className="bi bi-database-fill-up"></i>
          </Button>
        </div>
      </div>
      <hr />
      <Table responsive striped bordered hover>
        <thead>
          <tr className="text-center">
            <th>#</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>URL de Imagen</th>
            <th>Categoria</th>
            <th>Opciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto, fila) => (
            <ItemProducto
              key={producto.id}
              producto={producto}
              fila={fila + 1}
              borrarProducto={borrarProducto}
            ></ItemProducto>
          ))}
        </tbody>
      </Table>
    </section>
  );
};

export default Administrador;
