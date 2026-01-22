import { Navbar, Container, Nav, Button } from "react-bootstrap";
import logo from "../../assets/coffee_Logo.png";
import { NavLink, Link, useNavigate } from "react-router";
interface MenuProps {
  isLogueado: boolean;
  setIsLogueado: React.Dispatch<React.SetStateAction<boolean>>;
}

const Menu = ({ isLogueado, setIsLogueado }: MenuProps) => {
  const navegacion = useNavigate();

  const logout = () => {
    setIsLogueado(false);
    sessionStorage.removeItem("userKey");
    navegacion("/");
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to={"/"}>
          <img
            src={logo}
            alt="logo Rolling Coffee"
            className="img-fluid"
            width={150}
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <NavLink className="nav-link" to={"/"}>
              Inicio
            </NavLink>

            {isLogueado ? (
              <>
                <NavLink className={"nav-link"} to={"/admin"}>
                  Administrador
                </NavLink>
                <Button className="nav-link" onClick={logout}>logout</Button>
              </>
            ) : (
              <>
                <NavLink className="nav-link " to={"/login"}>
                  Login
                </NavLink>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Menu;
