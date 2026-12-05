import styles from "./ListadoProductos.module.css";

export function ListadoProductos({ productos, onEditar, onEliminar }) {

    if (productos.length === 0) {
        return <p>No hay productos cargados.</p>;
    }

    return (
		  <ul className={styles.lista}>
		    {productos.map((producto) => (
		      <li key={producto.id} className={styles.item}>
		        <span>{producto.nombre}</span>
		        <span>{producto.descripcion}</span>
		        <span>${producto.precio}</span>
		        <span>Stock: {producto.stock}</span>
		        {/* <span>Oferta: {producto.oferta ? "Sí" : "No"}</span> */}
				<button className={styles.botonEditar} onClick={() => onEditar(producto)}>Editar</button>
				<button className={styles.botonEliminar} onClick={() => onEliminar(producto.id)}>Eliminar</button>
		      </li>
		    ))}
		  </ul>
		);
}

