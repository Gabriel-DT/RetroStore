// El Exhibidor: Este es el componente presentacional puro. Es el encargado de la apariencia

import styles from './Equipo.module.css'

// Recibe las props usando destructuring
export function Equipo({ nombre, rol, imagen, email }) {


    return (
        <div className={styles.card}>
            {imagen && <img src={imagen} className={styles.imagen} alt={`Foto de ${nombre}`} />}
            <div className={styles.cardTitle}>
                <h3>{nombre}</h3>
            </div>
            {rol && <p>{rol}</p>}
            {email && <p>Email: {email}</p>}
        </div>
    )
}