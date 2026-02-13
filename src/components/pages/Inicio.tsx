import { Container, Row, Form } from "react-bootstrap";
import CardProducto from "./producto/CardProducto";
import type { Producto } from "../../types/types";
import { useState } from "react";

interface InicioProps {
  productos: Producto[];
}

const Inicio = ({ productos }: InicioProps) => {
  const [terminoBusqueda, setTerminoBusqueda] = useState<string>("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTerminoBusqueda(event.target.value);
  };

  const productosFiltrados = productos.filter((productos) => {
    return productos.nombre
      .toLowerCase()
      .includes(terminoBusqueda.toLowerCase());
  });

  console.log(productosFiltrados);

  return (
    <section className="mainSection">
      <img
        className="banner"
        src="https://images.pexels.com/photos/13591748/pexels-photo-13591748.jpeg"
        alt="fondo cafe"
      />
      <Container className="mt-5">
        <h1 className="display-4">Nuestros Productos</h1>
        <hr />
        <Form>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Buscar producto</Form.Label>
            <Form.Control
              type="text"
              placeholder="Buscar producto"
              onChange={handleInputChange}
              value={terminoBusqueda}
            />
          </Form.Group>
        </Form>
        <Row>
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map((producto) => (
                <CardProducto
                  key={producto.id}
                  producto={producto}
                ></CardProducto>
              ))
          ) : (
            productos.map((producto) => (
              <CardProducto
                key={producto.id}
                producto={producto}
              ></CardProducto>
            ))
          )}
        </Row>
      </Container>
    </section>
  );
};

export default Inicio;
