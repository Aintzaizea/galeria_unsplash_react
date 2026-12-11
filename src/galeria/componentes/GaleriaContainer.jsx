import { Card } from "../componentes/Card";


export const GaleriaContainer = ({ categoria }) => {


    const fotosApi = [1, 2, 3, 4, 5, 6] 





    return (
        <section >
            <h2>{categoria}</h2>
            <div className="galeriaContainer">
                {/*consulta fetch => JSON con las imágenes */}
                {fotosApi.map((foto) => {
                    return (
                        <Card/>
                        // <article key={foto}>
                        //     <h3>foto.title</h3>
                        //     <div>foto.image</div>
                        //     <p>descripción</p>
                        // </article>
                    );
                })}
            </div>
        </section>
    )
}
