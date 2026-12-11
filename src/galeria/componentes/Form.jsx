export const Form = ({state, setState}) => {
  const handleSubmit = (ev) => {
    ev.preventDefault();
    
    const categoria = ev.target.categoria.value.trim();

    if(categoria.length <1) return

    if (state.includes(categoria.toLowerCase)) return 

    setState([categoria.toLowerCase(), ...state])
    ev.target.reset();
    
    
  };

  return (
    <div>
        <h2>Formulario de búsqueda de categorías</h2>
        <form onSubmit={handleSubmit} action="">
            <input type="text" 
            name="categoria" 
            id="categoria" 
            placeholder="buscar" />
            <input type="submit"/>
        </form>
    </div>
  )
};
