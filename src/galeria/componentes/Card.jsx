export const Card = ({foto}) => {
    return (
        <article>
            <p>{foto.user.name}</p>
            <img src={foto.urls.small} alt={foto.alt_description} />
            <p>{foto.description}</p>
            
            
        </article>
    )
}