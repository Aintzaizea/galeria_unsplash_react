export const Form = ({state, setState}) => {
  const handleSubmit = (ev) => {
    ev.preventDefault();
    
    const categoria = ev.target.value.trim();
    setState([categoria, ...state])
    ev.target.reset();
    
  };

  return (
    <div>
        <h2>Formulario de búsqueda de categorías</h2>
        <form action="">
            <input type="text" 
            name="categoria" 
            id="categoria" 
            placeholder="buscar" />
            <input type="submit"/>
        </form>
    </div>
  )
};
