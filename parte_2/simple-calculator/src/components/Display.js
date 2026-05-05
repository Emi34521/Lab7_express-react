function Display({ value }) {
    return (
        //display del resultado, si no hay nada se muestra 0
        //además, tiene una clase para el estilo.
        <div className="display">
            <span className="display-text">{value || '0'}</span>
        </div>
    );
}
export default Display;