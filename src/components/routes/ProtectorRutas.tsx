import { Navigate, Outlet } from "react-router";

interface protectorProps {
  isLogueado: boolean;
}

const ProtectorRutas = ({ isLogueado }: protectorProps) => {
  if (!isLogueado) {
    return <Navigate to={"/"} />;
  }

  return <Outlet/>
};

export default ProtectorRutas;
