import { Link } from 'react-router-dom';
import styles from './AccesoDenegado.module.css';

export function AccesoDenegado() {
  return (
    <main className={styles.contenedor}>
      <section className={styles.tarjeta} role="alert">
        <span className={styles.codigo} aria-hidden="true">403</span>
        <h1>Acceso denegado</h1>
        <p>No tienes permisos para visitar esta página.</p>
        <div className={styles.acciones}>
          <Link to="/" className={styles.principal}>Volver al inicio</Link>
          <Link to="/productos" className={styles.secundario}>Ver productos</Link>
        </div>
      </section>
    </main>
  );
}
