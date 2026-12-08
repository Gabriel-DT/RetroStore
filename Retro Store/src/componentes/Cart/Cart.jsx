import React from 'react';
import { useCart } from '../../context/CartContext';
import styles from './Cart.module.css';

const Cart = () => {
    const { cart, removeFromCart, clearCart, getCartQuantity, getCartTotal } = useCart(); // Obtengo las funciones del contexto para manejar el carrito


    if (cart.length === 0) {
        return (
            <div className={styles.vacio}>
                <h2 className={styles.titulo}>Tus productos</h2>
                <p>El carrito está vacío.</p>
            </div>
        );
    }

    return (
        <main className={styles.pagina}>
            <h2 className={styles.titulo}>Tus productos</h2>

            <div className={styles.contenido}>
                <section className={styles.lista} aria-label="Productos del carrito">
                    {cart.map((producto) => (
                        <article key={producto.id} className={styles.item}>
                            <img src={producto.imagen} className={styles.imagen} alt={producto.nombre} />

                            <div className={styles.informacion}>
                                <h2>{producto.nombre}</h2>
                                <p>Precio unitario: ${producto.precio}</p>
                                <p>Cantidad: {producto.quantity}</p>
                                <p>Subtotal: ${producto.precio * producto.quantity}</p>
                                <button
                                    type="button"
                                    className={styles.botonEliminar}
                                    onClick={() => removeFromCart(producto.id)}
                                >
                                    Quitar producto
                                </button>
                            </div>
                        </article>
                    ))}
                </section>

                <aside className={styles.resumen}>
                    <h2>Total</h2>

                    <div className={styles.resumenFila}>
                        <span>Total de productos</span>
                        <span>{getCartQuantity()}</span>
                    </div>

                    <div className={`${styles.resumenFila} ${styles.total}`}>
                        <strong>Total a pagar</strong>
                        <strong>${getCartTotal()}</strong>
                    </div>

                    <button onClick={clearCart} className={styles.botonVaciar}>
                        Vaciar carrito
                    </button>
                </aside>
            </div>
        </main>
    );
};


export default Cart;