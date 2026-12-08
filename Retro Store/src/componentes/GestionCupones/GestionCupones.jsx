import { useEffect, useState } from 'react';
import {addDoc, collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db } from '../../firestore/config';
import styles from './GestionCupones.module.css';

export function GestionCupones() {
    const [codigo, setCodigo] = useState('');
    const [descuento, setDescuento] = useState('');
    const [cupones, setCupones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const obtenerCupones = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'cupones'));
                const datos = snapshot.docs.map((documento) => ({
                    id: documento.id,
                    ...documento.data(),
                }));

                setCupones(datos);
            } catch (error) {
                console.error(error);
                setError('No se pudieron cargar los cupones.');
            } finally {
                setCargando(false);
            }
        };

        obtenerCupones();
    }, []);

    const crearCupon = async (evento) => {
        evento.preventEvent;
        evento.preventDefault();
        setError('');

        const codigoNormalizado = codigo.trim().toUpperCase();
        const porcentaje = Number(descuento);

        if (!codigoNormalizado) {
            setError('Ingresá un código para el cupón.');
            return;
        }

        if (!Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
            setError('El descuento debe ser un número mayor a 0 y menor o igual a 100.');
            return;
        }

        const existeCodigo = cupones.some(
            (cupon) => cupon.codigo?.toUpperCase() === codigoNormalizado
        );

        if (existeCodigo) {
            setError('Ya existe un cupón con ese código.');
            return;
        }

        try {
            const referencia = await addDoc(collection(db, 'cupones'), {
                codigo: codigoNormalizado,
                descuento: porcentaje,
            });

            setCupones((cuponesActuales) => [
                ...cuponesActuales,
                {
                    id: referencia.id,
                    codigo: codigoNormalizado,
                    descuento: porcentaje,
                },
            ]);

            setCodigo('');
            setDescuento('');
        } catch (error) {
            console.error(error);
            setError('No se pudo crear el cupón.');
        }
    };

    const eliminarCupon = async (id) => {
        if (!window.confirm('¿Querés eliminar este cupón?')) {
            return;
        }

        try {
            await deleteDoc(doc(db, 'cupones', id));
            setCupones((cuponesActuales) =>
                cuponesActuales.filter((cupon) => cupon.id !== id)
            );
        } catch (error) {
            console.error(error);
            setError('No se pudo eliminar el cupón.');
        }
    };

    return (
        <main className={styles.contenedor}>
            <section className={styles.seccion}>
                <h2>Gestión de cupones</h2>

                <form className={styles.formulario} onSubmit={crearCupon}>
                    <div className={styles.campo}>
                        <label htmlFor="codigo">Código del cupón</label>
                        <input
                            id="codigo"
                            type="text"
                            value={codigo}
                            onChange={(evento) => setCodigo(evento.target.value)}
                            placeholder="Ej: RETRO20"
                            maxLength={30}
                            required
                        />
                    </div>

                    <div className={styles.campo}>
                        <label htmlFor="descuento">Descuento (%)</label>
                        <input
                            id="descuento"
                            type="number"
                            value={descuento}
                            onChange={(evento) => setDescuento(evento.target.value)}
                            placeholder="Ej: 20"
                            min="1"
                            max="100"
                            step="1"
                            required
                        />
                    </div>

                    <button className={styles.botonCrear} type="submit">
                        Crear cupón
                    </button>
                </form>

                {error && <p className={styles.error} role="alert">{error}</p>}
            </section>

            <section className={styles.seccion}>
                <h2>Cupones disponibles</h2>

                {cargando && <p>Cargando cupones...</p>}

                {!cargando && cupones.length === 0 && (
                    <p className={styles.vacio}>Todavía no hay cupones creados.</p>
                )}

                {!cargando && cupones.length > 0 && (
                    <div className={styles.lista}>
                        {cupones.map((cupon) => (
                            <article className={styles.cupon} key={cupon.id}>
                                <h3>{cupon.codigo}</h3>
                                <p>{cupon.descuento}% de descuento</p>
                                <button
                                    type="button"
                                    className={styles.botonEliminar}
                                    onClick={() => eliminarCupon(cupon.id)}
                                >
                                    Eliminar
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
