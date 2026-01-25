export interface User {
  email: string;
  password: string;
  isLogueado: boolean;
}

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
  descripcion_breve: string;
  descripcion_amplia: string;
}
