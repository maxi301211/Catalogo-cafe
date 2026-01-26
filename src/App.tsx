import Administrador from "./components/pages/Administrador";
import DetalleProducto from "./components/pages/DetalleProducto";
import Error404 from "./components/pages/Error404";
import Inicio from "./components/pages/Inicio";
import FormularioProducto from "./components/pages/producto/FormularioProducto";
import Login from "./components/pages/Login";
import Footer from "./components/shared/Footer";
import Menu from "./components/shared/Menu";
import { BrowserRouter, Routes, Route } from "react-router";
import { useEffect, useState } from "react";
import ProtectorRutas from "./components/routes/ProtectorRutas";
import type { Producto } from "./types/types";
import { v4 as uuidv4 } from "uuid";

function App() {
  const usuarioSessionStorage: boolean =
    JSON.parse(sessionStorage.getItem("userKey") as string) || false;
  const productosLocalStorage =
    JSON.parse(localStorage.getItem("productos-cafe") as string) || [];

  const [isLogueado, setIsLogueado] = useState(usuarioSessionStorage);
  const [productos, setProductos] = useState<Producto[]>(productosLocalStorage);

  useEffect(() => {
    localStorage.setItem("productos-cafe", JSON.stringify(productos));
  }, [productos]);

  const cargarProducto = (productoNuevo: Producto) => {
    productoNuevo.id = uuidv4();
    setProductos([...productos, productoNuevo]);
    return true;
  };

  const borrarProducto = (idProducto: string) => {
    const productosFiltrados = productos.filter(
      (producto) => producto.id !== idProducto,
    );
    setProductos(productosFiltrados);
    return true;
  };

  const buscarProducto = (idProducto: string): Producto =>
    productos.find((producto) => producto.id === idProducto) as Producto;

  const modificarProducto = (
    idProducto: string,
    producto: Producto,
  ): boolean => {
    const productosEditados = productos.map((itemProducto): Producto => {
      if (itemProducto.id === idProducto) {
        return {
          ...itemProducto,
          ...producto,
        };
      }
      return itemProducto;
    });
    setProductos(productosEditados);
    return true;
  };

  return (
    <>
      <BrowserRouter>
        <Menu isLogueado={isLogueado} setIsLogueado={setIsLogueado}></Menu>
        <main>
          <Routes>
            <Route
              path="/"
              element={<Inicio productos={productos}></Inicio>}
            ></Route>
            <Route
              path="/detalle/:id"
              element={
                <DetalleProducto
                  buscarProducto={buscarProducto}
                ></DetalleProducto>
              }
            ></Route>
            <Route
              path="/login"
              element={<Login setIslogueado={setIsLogueado}></Login>}
            ></Route>
            <Route
              path="/admin"
              element={
                <ProtectorRutas isLogueado={isLogueado}></ProtectorRutas>
              }
            >
              <Route
                index
                element={
                  <Administrador
                    setProductos={setProductos}
                    productos={productos}
                    borrarProducto={borrarProducto}
                  ></Administrador>
                }
              ></Route>
              <Route
                path="/admin/crear"
                element={
                  <FormularioProducto
                    titulo={"Crear producto"}
                    cargarProducto={cargarProducto}
                  ></FormularioProducto>
                }
              ></Route>
              <Route
                path="/admin/editar/:id"
                element={
                  <FormularioProducto
                    titulo={"Editar producto"}
                    buscarProducto={buscarProducto}
                    modificarProducto={modificarProducto}
                  ></FormularioProducto>
                }
              ></Route>
            </Route>
            <Route path="*" element={<Error404></Error404>}></Route>
          </Routes>
        </main>
        <Footer></Footer>
      </BrowserRouter>
    </>
  );
}

export default App;
