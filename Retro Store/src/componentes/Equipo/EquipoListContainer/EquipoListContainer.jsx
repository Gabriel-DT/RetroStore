// El Cerebro (ListContainer): Es el componente contenedor. Su única misión es tener la lógica y conseguir los datos.

import { EquipoList } from "../EquipoList/EquipoList"
import { useState, useEffect } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firestore/config";

export function EquipoListContainer() {
    const [equipo, setEquipo] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        async function obtenerEquipo() {
            try {
                const usuariosRef = collection(db, 'usuarios');
                const consultaEquipo = query(usuariosRef, where('staff', '==', true));
                const snapshot = await getDocs(consultaEquipo);

                const datos = snapshot.docs.map((documento) => ({
                    id: documento.id,
                    ...documento.data(),
                }));

                setEquipo(datos);

            } catch (error) {
                setError(error.message);

            } finally {
                setCargando(false);
            }
        }

        obtenerEquipo();
    }, []);

    if (cargando) {
        return <p>Cargando equipo, por favor espere...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    if (equipo.length === 0) {
        return <p>No hay equipo disponible.</p>;
    }

    return (
        <EquipoList
            equipo={equipo}
            mensaje="Nuestro equipo"
        />
    );
}