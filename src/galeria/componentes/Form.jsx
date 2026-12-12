export const Form = ({ onBuscar }) => {
  const handleSubmit = async (ev) => {
    ev.preventDefault();

    const categoria = ev.target.categoria.value.trim().toLowerCase();

    if (categoria.length < 1) return

    ev.target.reset();

    try {
      await onBuscar(categoria);
    } catch (error) {
      console.error("Error al buscar fotos:", error.message);
    }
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
