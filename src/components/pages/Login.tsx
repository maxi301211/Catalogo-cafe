import { Row, Col, Form, Button } from "react-bootstrap";

const Login = () => {
  return (
    <section className="container">
      <h1 className="display-4 my-3">Página de Login</h1>
      <Row xs={1} md={2}>
        <Col>
          <Form>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Introduzca su email" />
              <Form.Text className="text-danger">
                Mostrar mensaje de error
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contrseña</Form.Label>
              <Form.Control type="password" placeholder="Introduzca su contraseña" />
              <Form.Text className="text-danger">
                Mostrar mensaje de error
              </Form.Text>
            </Form.Group>
            <Button variant="success·" type="submit">
              Submit
            </Button>
          </Form>
        </Col>
        <Col>
        <img src="https://images.pexels.com/photos/885021/pexels-photo-885021.jpeg" alt="Imagen de café" className="img-login" /></Col>
      </Row>
    </section>
  );
};

export default Login;
