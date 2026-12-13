import { Card } from "../componentes/Card";


export const GaleriaContainer = ({ categoria, onCambiarPagina }) => {

    const {nombre, fotos, pagina: totalPaginas} = categoria;
    

    return (
        <section >
            <h2>{nombre}</h2>
            <div className="galeriaContainer">
                {/*consulta fetch => JSON con las imágenes */}
                {fotos.map((foto) => {
                    return (
                        <Card foto={foto} key={foto.id} />
                    );
                })}
            </div>

            {/* Controles de paginación: solo se muestran si hay más de 1 página */}
            {
            
            }


        </section>
    )
}
