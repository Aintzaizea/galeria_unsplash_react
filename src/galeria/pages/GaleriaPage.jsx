import { useState } from "react";
import { Form } from "../componentes/Form";
import { GaleriaContainer } from "../componentes/GaleriaContainer";

const URL_BASE = "https://api.unsplash.com/search/photos";
const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const GaleriaPage = () => {

    const [categorias, setCategorias] = useState([])

    const buscarCategoria = async (nombre) => {
        const url = `${URL_BASE}?query=${encodeURIComponent(nombre)}&per_page=6&client_id=${API_KEY}`

        const respuesta = await fetch(url)
        if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`)

        const data = await respuesta.json()

        // la más reciente primero
        setCategorias((prev) => [{ nombre, fotos: data.results }, ...prev])
    }

    return (

        <>

            <h1>Galería</h1>
            <Form onBuscar={buscarCategoria} />

            <section>
                {/* se repite por cada elemento del estado de categorias */}

                {categorias.map((categoria, index) => {
                    return (
                        <GaleriaContainer categoria={categoria} key={index} />
                    );
                })}


            </section>
        </>


    )


}
