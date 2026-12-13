import { useState } from "react";
import { Form } from "../componentes/Form";
import { GaleriaContainer } from "../componentes/GaleriaContainer";

const URL_BASE = "https://api.unsplash.com/search/photos";
const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

{/* 1. vamos a separar la llamada de forma independiente. luego moveremos a hook */}
const obtenerFtPorCategoria = async (nombre)=>{
    const url = `${URL_BASE}?query=${encodeURIComponent(nombre)}&per_page=8&client_id=${API_KEY}`;
    const respuesta = await fetch(url);
    
    if (!respuesta.ok) {
        throw new Error(`Error al buscar fotos (${respuesta.status})`);
    }
    const data = await respuesta.json();
    return data.results;
}

{/* 2. vamos evitar que las categorias se repitan y a la vez añadir la busqueda más reciente al inicio */}
export const GaleriaPage = () => {

    const [categorias, setCategorias] = useState([])

    const buscarCategoria = async (nombre) => {

        {/*evitar categorias repetidas en nuestra llamada api */}
        const existe =categorias.some((cat)=> cat.nombre === nombre);
        if (existe){
            alert(`la categoria "${nombre}" ya esta en galeria`);
            return
        }
        
        const fotos = await obtenerFtPorCategoria(nombre);

        {/*vamos añadir la más reciente al incio */}
        setCategorias ((prev) =>[{nombre, fotos}, ...prev]);
    };
              
    
    return (

        <>

            <h1>Galería</h1>
            <Form onBuscar={buscarCategoria} />

            <section>
                {/* se repite por cada elemento del estado de categorias */}
                {categorias.map((categoria) => {
                    return (
                        <GaleriaContainer 
                        categoria={categoria} 
                        key={categoria.nombre} />
                    );
                })}


            </section>
        </>
    );
};
