import { Col, Card } from "react-bootstrap";
import { Link } from "react-router";
import type { Producto } from "../../../types/types";

interface CardProps {
  producto: Producto;
}

const CardProducto = ({ producto }: CardProps) => {
  return (
    <Col md={4} lg={3} className="mb-3">
      <Card className="h-100">
        <div>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="card-img-top-nueva"
          />
        </div>
        <Card.Body>
          <Card.Title className="primary-font">{producto.nombre}</Card.Title>
          <Card.Text>
            {producto.descripcion_breve} <br className="mb-2" />
            <span className="fw-bold">Precio: ${producto.precio}</span>
          </Card.Text>
        </Card.Body>
        <Card.Footer className="text-end">
          <Link to={"/detalle/" + producto.id} className="me-2 btn btn-success">
            Ver más
          </Link>
        </Card.Footer>
      </Card>
    </Col>
  );
};

export default CardProducto;
