import { useState } from "react";
import { Form } from "../componentes/Form";


export const GaleriaPage = () => {

    const [categorias, setCategorias]= useState(['naturaleza', 'ciuadad'])
        {/*abajo será de momento como ejemplo */}
    const fotosApi= [1,2,3,4,5,6]

    {/*console.log(categorias)*/}

    {/* AQUI VA LA LOGICA */ }

    return (

        <>
        
        <h1>Galería</h1>
        {/* formulario */}
        {/*props para actualizar las lista: */}
        <Form state={categorias} setState={setCategorias} /> 

    
        <section>
            {/* se repite por cada elemento del estado de categorias */}
            
            {categorias.map((categoria)=>{
                return(
                    <section key= {categoria}>
                        <h2>{categoria}</h2>
                        <div className="gridContainer">
                            {/*consulta fetch => JSON con las imágenes */}
                            {fotosApi.map((foto)=>{
                                return (
                                <article key= {foto}>
                                    <h3>título</h3>
                                    <div>foto</div>
                                    <p>descripción</p>
                                </article>
                                );
                            })}
                        </div>
                    </section>
                );
            })}
    

            {/* abre galeria de la primera categoria */}
            <h2>naturaleza</h2>
            {/* imagen 1 */}
            {/* imagen 2 */}
            {/* imagen 3 */}
            {/* cierra galeria de la primera categoria */}

            {/* abre galeria de la segunda categoria */}
            <h2>ciudad</h2>
            {/* imagen 1 */}
            {/* imagen 2 */}
            {/* imagen 3 */}
            {/* cierra galeria de la segunda categoria */}

            {/* abre galeria de la tercera categoria */}
            <h2>animales</h2>
            {/* imagen 1 */}
            {/* imagen 2 */}
            {/* imagen 3 */}
            {/* cierra galeria de la tercera categoria */}

        </section>
        </>
        

    )


}