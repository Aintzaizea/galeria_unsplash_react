import { useState } from "react";
import { Form } from "../componentes/Form";
import { GaleriaContainer } from "../componentes/GaleriaContainer";

const URL_BASE = "https://api.unsplash.com/search/photos";
const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;



/*1. vamos a separar la llamada de forma independiente. luego moveremos a hook, y ahora recibe también el número de página (por defecto es 1)*/
const obtenerFtPorCategoria = async (nombre, page= 1)=>{
    const url = `${URL_BASE}?query=${encodeURIComponent(nombre)}&page=${page}&per_page=8&client_id=${API_KEY}`;
    const respuesta = await fetch(url);
    
    if (!respuesta.ok) {
        throw new Error(`Error al buscar fotos (${respuesta.status})`);
    }

    const data = await respuesta.json();
    // Devolvemos tanto las fotos como el total de páginas que tiene Unsplash
    return {
        fotos : data.results,
        totalPaginas: data.total_pages,
    };
};

/* 2. vamos evitar que las categorias se repitan y añadir la busqueda más reciente al inicio */
export const GaleriaPage = () => {

    const [categorias, setCategorias] = useState([])

    const buscarCategoria = async (nombre) => {

        //evitar categorias repetidas en nuestra llamada api
        const existe =categorias.some((cat)=> cat.nombre === nombre);
        if (existe){
            alert(`la categoria "${nombre}" ya esta en galeria`);
            return
        }
        
        // Al buscar por primera vez, empieza en la página 1
        const {fotos, totalPaginas} = await obtenerFtPorCategoria(nombre, 1);

        //si el usuario escribe snaskjndj, o si escribe palabra repetida, devolveremos mensaje:
        if (fotos.length === 0) {
            alert(`No se encontraron imágenes para "${nombre}".`);
            return;
        }

        //vamos añadir la más reciente al incio junto con los datos de paginación
        setCategorias ((prev) =>[{nombre, fotos, pagina: 1, totalPaginas}, ...prev]);
    };

    // 3. Cambia de página únicamente en la categoría seleccionada
    const cambiarPagina = async (nombre, nuevaPagina) => {
        const { fotos } = await obtenerFtPorCategoria (nombre, nuevaPagina);
            setCategorias((prev) =>
            prev.map((cat)=>
            cat.nombre === nombre ? {...cat, fotos, pagina: nuevaPagina} : cat
        ))
        return
    }
        
    
    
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
                        key={categoria.nombre}
                        onCambiarPagina={cambiarPagina} />
                    );
                })}


            </section>
        </>
    );
};
