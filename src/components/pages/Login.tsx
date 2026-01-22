import { Row, Col, Form, Button } from "react-bootstrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import { type Users } from "../../types/types"

interface LoginProps {
  setIslogueado: React.Dispatch<React.SetStateAction<boolean>>
}


const Login = ({setIslogueado}: LoginProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Users>();

        const navegacion = useNavigate()


  const loginUSer: SubmitHandler<Users> = (user: Users) => {
    if(user.email === import.meta.env.VITE_API_EMAIL && user.password === import.meta.env.VITE_API_PASSWORD){
      setIslogueado(true)
      sessionStorage.setItem('keyUser', JSON.stringify(true))
        navegacion('/admin')
    }else{
        console.log('correo o contraseña incorrecta')
    }
    reset();
  };

  return (
    <section className="container">
      <h1 className="display-4 my-3">Página de Login</h1>
      <Row xs={1} md={2}>
        <Col>
          <Form onSubmit={handleSubmit(loginUSer)}>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Introduzca su email"
                {...register("email", {
                  required: "El email es obligatorio",
                  pattern: {
                    value:
                      /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
                    message:
                      "El email debe tener un formato valido. Ej: alguien@algunlugar.com",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.email?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contrseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Introduzca su contraseña"
                {...register("password", {
                  required: "La contraseña es obligatoria",
                  pattern: {
                    value:
                      /^(?=.*\d)(?=.*[\u0021-\u002b\u003c-\u0040])(?=.*[A-Z])(?=.*[a-z])\S{8,16}$/,
                    message:
                      "La contraseña debe tener entre 8 y 16 caracteres, al menos un dígito, al menos una minúscula, al menos una mayúscula y al menos un caracter especial.",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.password?.message}
              </Form.Text>
            </Form.Group>
            <Button variant="success" type="submit">
              Submit
            </Button>
          </Form>
        </Col>
        <Col>
          <img
            src="https://images.pexels.com/photos/885021/pexels-photo-885021.jpeg"
            alt="Imagen de café"
            className="img-login"
          />
        </Col>
      </Row>
    </section>
  );
};

export default Login;
