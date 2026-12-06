import styles from './Header.module.css'
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

function Header() {

const { getCartQuantity } = useCart(); // Obtengo la función del contexto para obtener la cantidad de productos en el carrito
const totalItems = getCartQuantity(); // Obtengo la cantidad total de productos en el carrito
const { user, logout } = useAuth(); // Obtengo el usuario autenticado del contexto de autenticación

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1>Retro Store</h1>

        <nav className={styles.navbar} aria-label="Navegación principal">
          <Link to="/productos" className={styles.navButton}>
            Productos
          </Link>
          <Link to="/nosotros" className={styles.navButton}>
            Equipo
          </Link>
          <Link to="/cart" className={styles.navButton}>
            Carrito ({ totalItems > 0 && <span>{totalItems}</span> })
          </Link>

          {user ? (
            <>
              <span className={styles.userEmail}> Hola, {user.email}</span>
              {user.rol === 'admin' && (
                <Link to="/Gestion"> Gestionar Productos </Link>)}
              <button onClick={logout} className={styles.navButton}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login" className={styles.navButton}>
              Iniciar sesión
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;