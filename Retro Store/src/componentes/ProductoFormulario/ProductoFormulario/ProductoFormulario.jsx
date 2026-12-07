import React from 'react';
import styles from './ProductoFormulario.module.css';

// export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen }) {

//     return (
//         <form className={styles.form} onSubmit={manejarEnvio}>
//             <div className={styles.headerForm}>
//                 <h3 className={styles.title}>Agregar Nuevo Producto</h3>
//             </div>

//             <div className={styles.fieldGroup}>
//                 <label className={styles.label}>Nombre del Producto</label>
//                 <input
//                     className={styles.input}
//                     type="text"
//                     placeholder="Ej: Teclado Mecánico"
//                     name="nombre" // Atributo clave para identificar el input
//                     value={datosForm.nombre}
//                     onChange={manejarCambio}
//                 />
//             </div>

//             <div className={styles.fieldGroup}>
//                 <label className={styles.label}>Precio</label>
//                 <input
//                     className={styles.input}
//                     type="number"
//                     placeholder="Ej: 95"
//                     name="precio" // Atributo clave
//                     value={datosForm.precio}
//                     onChange={manejarCambio}
//                 />
//             </div>

//             <div className={styles.fieldGroup}>
//                 <label className={styles.label}>Stock</label>
//                 <input
//                     className={styles.input}
//                     type="number"
//                     placeholder="Ej: 5"
//                     name="stock"
//                     value={datosForm.stock}
//                     onChange={manejarCambio}
//                 />
//             </div>

//             <div className={styles.fieldGroup}>
//                 <label className={styles.label}>Imagen</label>
//                 <input
//                     className={styles.fileInput}
//                     type="file"
//                     name="imagen"
//                     onChange={manejarCambioImagen}
//                 />
//             </div>

//             <button className={styles.submitButton} type="submit">
//                 Guardar Producto
//             </button>
//         </form>
//     );
// }


export function ProductoFormulario({
    datosForm,
    manejarCambio,
    manejarEnvio,
    modoEdicion = false,
    onCancelar
}) {
    return (
        <form onSubmit={manejarEnvio} className={styles.formulario}>

            <h3 className={styles.title}>
                {modoEdicion ? "Editar producto" : "Agregar nuevo producto"}
            </h3>

            <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="id">ID:</label>
                <input
                    id="id"
                    className={styles.input}
                    type="text"
                    name="id"
                    value={datosForm.id}
                    onChange={manejarCambio}
                    disabled={modoEdicion}
                    required
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="nombre">Nombre:</label>
                <input
                    id="nombre"
                    className={styles.input}
                    type="text"
                    name="nombre"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="precio">Precio:</label>
                <input
                    id="precio"
                    className={styles.input}
                    type="number"
                    name="precio"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    min="0.01"
                    step="0.01"
                    required
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="stock">Stock:</label>
                <input
                    id="stock"
                    className={styles.input}
                    type="number"
                    name="stock"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    min="0"
                    step="1"
                    required
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="imagen">Imagen (URL):</label>
                <input
                    id="imagen"
                    className={styles.input}
                    type="url"
                    name="imagen"
                    value={datosForm.imagen}
                    onChange={manejarCambio}
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="detalles">Detalles:</label>
                <textarea
                    id="detalles"
                    className={styles.textarea}
                    name="detalles"
                    value={datosForm.detalles}
                    onChange={manejarCambio}
                />
            </div>

            <div className={styles.checkGroup}>
                <input
                    id="oferta"
                    className={styles.checkbox}
                    type="checkbox"
                    name="oferta"
                    checked={datosForm.oferta}
                    onChange={manejarCambio}
                />
                <label className={styles.label} htmlFor="oferta">Producto en oferta</label>
            </div>

            <button className={styles.submitButton} type="submit">
                {modoEdicion ? "Actualizar producto" : "Guardar producto"}
            </button>

            {modoEdicion && (
                <button className={styles.cancelButton} type="button" onClick={onCancelar}>
                    Cancelar edición
                </button>
            )}

        </form>
    );
}
