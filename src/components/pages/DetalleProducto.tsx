import { Container, Card, Row, Col } from "react-bootstrap";
import { useMemo } from "react";
import { useParams } from "react-router";
import type { Producto } from "../../types/types";

interface DetalleProps {
  buscarProducto: (idProducto: string) => Producto;
}

const DetalleProducto = ({ buscarProducto }: DetalleProps) => {
  const { id } = useParams();
  const productoBuscado = useMemo(() => {
    return id ? buscarProducto(id) : null;
  }, [buscarProducto, id]);
  return (
    <Container className="my-3 mainSection">
      {productoBuscado ? (
        <Card>
          <Row>
            <Col md={6}>
              <Card.Img variant="top" src={productoBuscado.imagen} alt={productoBuscado.nombre}/>
            </Col>
            <Col md={6}>
              <Card.Body>
                <Card.Title className="primary-font">
                  {productoBuscado.nombre}
                </Card.Title>
                <hr />
                <Card.Text>
                  {productoBuscado.descripcion_amplia}
                  <br />
                  <br />
                  <span className="primary-font fw-semibold ">
                    Categoria:
                  </span>{" "}
                  {productoBuscado.categoria}
                  <br className="mb-3" />
                  <span className="primary-font fw-semibold ">
                    Precio: ${productoBuscado.precio}
                  </span>
                </Card.Text>
              </Card.Body>
            </Col>
          </Row>
        </Card>
      ) : (
        <p>Cargando producto...</p>
      )}
    </Container>
  );
};

export default DetalleProducto;
