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
        return auth.signInWithEmailAndPassword(auth, email, password);
    };

    const signup = async (email, password) => {
        return auth.createUserWithEmailAndPassword(auth, email, password);
    };

    const logout = async () => {
        return auth.signOut();
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            try {
                if (currentUser) {
                    const userRef = doc(db, 'usuariosRoles', currentUser.uid);

                    const userSnap = await getDoc(userRef);

                    const rol = userSnap.exists() ? userSnap.data().rol : 'user';

                    setUser({ ...currentUser, rol });
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error('Error al obtener el rol del usuario:', error);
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

