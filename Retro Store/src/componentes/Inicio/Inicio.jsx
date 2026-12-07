import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readProductos } from '../../services/productosServices';
import { Producto } from '../Producto/Producto/Producto';
import styles from './Inicio.module.css';

export function Inicio() {
  const [productosOferta, setProductosOferta] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarOfertas() {
      try {
        const productos = await readProductos();
        setProductosOferta(productos.filter((producto) => producto.oferta === true));
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    }

    cargarOfertas();
  }, []);

  return (
    <main className={styles.inicio}>
      <section className={styles.hero}>
        <img
          src="https://i.ibb.co/zh54ZQh5/Retro-Store2.png"
          alt="Retro Store"
          className={styles.logo}
        />
        <p className={styles.slogan}>Lo clásico vuelve a jugar.</p>
        <Link to="/productos" className={styles.verProductos}>
          Ver todos los productos
        </Link>
      </section>

      <section className={styles.ofertas}>
        <div className={styles.tituloSeccion}>
          <span className={styles.etiqueta}>Ofertas destacadas</span>
        </div>

        {cargando && <p>Cargando ofertas...</p>}
        {error && <p className={styles.error}>Error: {error}</p>}

        {!cargando && !error && productosOferta.length === 0 && (
          <p className={styles.sinOfertas}>Por ahora no hay productos en oferta.</p>
        )}

        {!cargando && !error && productosOferta.length > 0 && (
          <div className={styles.listaOfertas}>
            {productosOferta.map((producto) => (
              <Producto key={producto.id} {...producto} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
