import { Card } from "../componentes/Card";


export const GaleriaContainer = ({ categoria }) => {

    return (
        <section >
            <h2>{categoria.nombre}</h2>
            <div className="galeriaContainer">
                {/*consulta fetch => JSON con las imágenes */}
                {categoria.fotos.map((foto) => {
                    return (
                        <Card foto={foto} key={foto.id} />

                    );
                })}
            </div>
        </section>
    )
}
