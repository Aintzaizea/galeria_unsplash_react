import { Card } from "../componentes/Card";


export const GaleriaContainer = ({ categoria, onCambiarPagina }) => {

    const {nombre, fotos, pagina, totalPaginas} = categoria;

     // Guardamos los controles en una variable para reutilizarlos arriba y abajo 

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
            
            {totalPaginas >1 && (
                <div className="paginacion">
                    <button disabled= {pagina <= 1} onClick= {()=> onCambiarPagina(nombre, pagina -1)}
                    >Anterior
                    </button>

                    <span>Página {pagina} de {totalPaginas}</span>

                    <button disabled= {pagina >= totalPaginas} onClick= {()=> onCambiarPagina(nombre, pagina +1)}
                    >Siguiente
                    </button>
                </div>
            )}
        </section>
    )
}
