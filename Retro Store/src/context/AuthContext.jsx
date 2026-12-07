import { createContext, useState, useContext, useEffect } from 'react';
import { auth, db } from '../firestore/config';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

// Context para la autenticación
export const AuthContext = createContext();

// Consumer
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
};

// Provider
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Estado para almacenar la información del usuario autenticado
    const [loading, setLoading] = useState(true);

    const login = async (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signup = async (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const logout = async () => {
        return signOut(auth);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            try {
                if (currentUser) {
                    const userRef = doc(db, 'usuarios', currentUser.uid);
                    const userSnap = await getDoc(userRef);

                    if (userSnap.exists()) {
                        const perfil = userSnap.data();
                        setUser({
                            ...currentUser,
                            nombre: perfil.nombre ?? '',
                            rol: perfil.rol ?? 'user',
                            staff: perfil.staff === true,
                        });
                    } else {
                        setUser({ ...currentUser, nombre: '', rol: 'user', staff: false });
                    }
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error('Error al obtener el perfil del usuario:', error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

};

