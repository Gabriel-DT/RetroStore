import { collection, getDocs, getDoc, setDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firestore/config";

const productosdb = collection(db, 'productos');

// Read - Obtener todos los documentos de la colección

export const readProductos = async () => {
    const resp = await getDocs(productosdb);

    return resp.docs.map((doc) => ({
        ...doc.data(), id: doc.id
    }));
};

export const crearProducto = async (producto) => {
    const { id, ...datosProducto } = producto;
    const idLimpio = id.trim();
    const docRef = doc(db, 'productos', idLimpio); // Creo una referencia para ir a buscarlo a Firestore

    const documentoExistente = await getDoc(docRef);  // Verifico si el documento ya existe en Firestore

    if (documentoExistente.exists()) {
        return null; // El documento ya existe, no se puede crear uno nuevo con el mismo ID
    }

    await setDoc(docRef, datosProducto); // Si el documento no existe, lo creo en Firestore con los datos proporcionados (la conexión y el ID y los datos del producto).

    return { ...datosProducto, id: idLimpio }; // Retorna el producto creado con el ID limpio
}

export const actualizarProducto = async (producto) => {
    const { id, ...datosProducto } = producto;
    const idLimpio = id.trim();
    const docRef = doc(db, 'productos', idLimpio); // Creo una referencia para ir a buscarlo a Firestore

    const documentoExistente = await getDoc(docRef);  // Verifico si el documento ya existe en Firestore

    if (!documentoExistente.exists()) {
        return null; // El documento no existe, no se puede actualizar
    }

    await updateDoc(docRef, datosProducto); // Actualizo el documento en Firestore con los nuevos datos

    return { ...datosProducto, id: idLimpio }; // Retorna el producto actualizado con el ID limpio
}

export const eliminarProducto = async (id) => {
    const idLimpio = id.trim();
    const docRef = doc(db, 'productos', idLimpio); // Creo una referencia para ir a buscarlo a Firestore
    await deleteDoc(docRef); // Elimino el documento de Firestore
}