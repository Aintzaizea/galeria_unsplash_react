import { useState } from "react";
import { Form } from "../componentes/Form";
import { GaleriaContainer } from "../componentes/GaleriaContainer";

export const GaleriaPage = () => {

    const [categorias, setCategorias] = useState(['naturaleza', 'ciudad'])
    {/*abajo será de momento como ejemplo */ }
    
    console.log(categorias)

    {/* AQUI VA LA LOGICA */ }

    return (

        <>

            <h1>Galería</h1>
            {/* formulario */}
            {/*props para actualizar las lista: */}
            <Form state={categorias} setState={setCategorias} />


            <section>
                {/* se repite por cada elemento del estado de categorias */}
                
                {categorias.map((categoria) => {
                    return (
                        <GaleriaContainer categoria={categoria} key={categoria} />
                    );
                })}


            </section>
        </>


    )


}