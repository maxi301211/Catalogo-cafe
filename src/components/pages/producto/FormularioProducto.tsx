import { Form, Button } from "react-bootstrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { Producto } from "../../../types/types";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";

interface FormProductosProps {
  titulo: string;
  cargarProducto?: (nuevoProducto: Producto) => boolean;
  buscarProducto?: (idProducto: string) => Producto;
  modificarProducto?: (idProducto: string, producto: Producto)=>boolean; 
}

const FormularioProducto = ({
  titulo,
  cargarProducto,
  buscarProducto,
  modificarProducto
}: FormProductosProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Producto>();

  const { id } = useParams()

  const navegacion = useNavigate()
  
  useEffect(() => {
    if (titulo === 'Editar producto' && buscarProducto && id) {
      const productoEditar = buscarProducto(id);
      reset(productoEditar);
    }
  }, [titulo, buscarProducto, id, reset]);

  const onSubmit: SubmitHandler<Producto> = (producto) => {
    if (titulo === "Crear producto") {
      if (cargarProducto?.(producto)) {
        Swal.fire({
          title: "Creaste un producto",
          text: `El producto ${producto.nombre} ha sido creado con exito.`,
          icon: "success",
        });
        reset();
      } else {
        Swal.fire({
          title: "Upss!",
          text: `El producto ${producto.nombre} no ha podido ser creado. Intente nuevamente en unos minutos.`,
          icon: "error",
        });
      }
    } else {
      if (modificarProducto && id) {
        modificarProducto(id, producto);
        Swal.fire({
          title: "Producto editado",
          text: `El producto ${producto.nombre} ha sido editado con éxito.`,
          icon: "success",
        });
        navegacion('/admin')
      } else {
        Swal.fire({
          title: "Upss!",
          text: `El producto ${producto.nombre} no ha podido ser editado. Intente nuevamente en unos minutos.`,
          icon: "error",
        });
      }
    }
  };

  return (
    <section className="container mainSection">
      <h1 className="display-4 mt-5">{titulo}</h1>
      <hr />
      <Form onSubmit={handleSubmit(onSubmit)} className="my-4">
        <Form.Group className="mb-3" controlId="formNombreProdcuto">
          <Form.Label>Producto*</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: Cafe"
            {...register("nombre", {
              required: "El nombre del producto es obligatorio",
              minLength: {
                value: 2,
                message:
                  "El nombre del producto debe tener como minimo 2 caracteres",
              },
              maxLength: {
                value: 100,
                message:
                  "El nombre del producto debe tener como maximo 100 caracteres",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.nombre?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formPrecio">
          <Form.Label>Precio*</Form.Label>
          <Form.Control
            type="number"
            placeholder="Ej: 50"
            {...register("precio", {
              required: "El precio del producto es obligatorio",
              min: {
                value: 50,
                message: "El valor del producto no puede ser menor de $50",
              },
              max: {
                value: 1000000,
                message: "EL valor del producto no puede ser mayor a $1000000",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.precio?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formImagen">
          <Form.Label>Imagen URL*</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: https://www.pexels.com/es-es/vans-en-blanco-y-negro-fuera-de-la-decoracion-para-colgar-en-la-pared-1230679/"
            {...register("imagen", {
              required: "La URL de la imagen del producto es obligatoria",
              pattern: {
                value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/,
                message:
                  "El formato de la url debe ser valido. Ej: https://ejemplo.com/imagen.jpg",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.imagen?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formPrecio">
          <Form.Label>Categoría*</Form.Label>
          <Form.Select
            {...register("categoria", {
              required: "Debe seleccionar una categoria",
            })}
          >
            <option value="">Seleccione una opcion</option>
            <option value="Infusiones">Infusiones</option>
            <option value="Batidos">Batidos</option>
            <option value="dulce">Dulce</option>
            <option value="salado">Salado</option>
          </Form.Select>
          <Form.Text className="text-danger">
            {errors.categoria?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formImagen">
          <Form.Label>Descripción breve*</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: Una taza de café suave y aromático."
            as="textarea"
            {...register("descripcion_breve", {
              required: "la descripción breve es un dato obligatorio",
              minLength: {
                value: 5,
                message:
                  "La descripción breve debe tener al menos 5 caracteres",
              },
              maxLength: {
                value: 200,
                message:
                  "La descripción breve debe tener como maximo 200 caracteres",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.descripcion_breve?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formImagen">
          <Form.Label>Descripción Amplia*</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: El café americano es una bebida caliente que consiste en un espresso diluido con agua caliente, lo que resulta en una taza de café suave y aromático. Es una opción popular para aquellos que prefieren un café menos intenso que el espresso tradicional. Perfecto para disfrutar en cualquier momento del día."
            as="textarea"
            rows={4}
            {...register("descripcion_amplia", {
              required: "La descripción amplia es un dato obligatorio",
              minLength: {
                value: 10,
                message:
                  "La descripción amplia debe tener al menos 10 caracteres",
              },
              maxLength: {
                value: 500,
                message:
                  "La decripción amplia debe tener como maximo 500 caracteres",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.descripcion_amplia?.message}
          </Form.Text>
        </Form.Group>

        <Button type="submit" variant="success">
          Guardar
        </Button>
      </Form>
    </section>
  );
};

export default FormularioProducto;
