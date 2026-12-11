import { Card } from "../componentes/Card";


export const GaleriaContainer = ({ categoria }) => {

    const fotosApi = [1, 2, 3, 4, 5, 6] 

    const llamadaApi = async () => {
        try {
            
        } catch (error) {
            
        }
    }


    return (
        <section >
            <h2>{categoria}</h2> 
            <div className="galeriaContainer">
                {/*consulta fetch => JSON con las imágenes */}
                {fotosApi.map((foto) => {
                    return (
                        <Card foto = {foto} key = {foto}/>
                        
                    );
                })}
            </div>
        </section>
    )
}
