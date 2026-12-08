import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const auth = getAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate("/");
        } catch (error) {
            console.error("Error al iniciar sesión:", error.code, error.message);
            setError("Correo o contraseña incorrectos. Intentá nuevamente.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className={styles.contenedor}>
            <section className={styles.tarjeta}>
                <header className={styles.encabezado}>
                    <h1>Iniciar sesión</h1>
                    <p>Ingresá tus datos para acceder a tu cuenta.</p>
                </header>

                <form className={styles.formulario} onSubmit={handleLogin}>
                    {error && (
                        <p className={styles.error} role="alert">{error}</p>
                    )}

                    <div className={styles.campo}>
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="nombre@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className={styles.campo}>
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Ingresá tu contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <button className={styles.boton} type="submit" disabled={cargando}>
                        {cargando ? "Ingresando..." : "Iniciar sesión"}
                    </button>
                </form>
            </section>
        </main>
    );
}