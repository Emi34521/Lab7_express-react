function ButtonPanel({ onButtonClick }) {
    const buttons = [
        'AC', 'DEL', '', '',
        '7', '8', '9', '/',
        '4', '5', '6', '*',
        '1', '2', '3', '-',
        '0', '.', '=', '+'
    ];

    const getButtonClass = (btn) => {
        // Asignar clases específicas para cada tipo de botón
        if (btn === '') return 'btn-empty';
        if (btn === 'AC') return 'btn btn-danger';
        if (btn === 'DEL') return 'btn btn-warning';
        if (btn === '=') return 'btn btn-equals';
        if (['/', '*', '-', '+'].includes(btn)) return 'btn btn-operator';
        return 'btn btn-number';
    };

    return (
        // Renderizar los botones, asignando clases según su tipo y manejando el clic para cada uno.
        <div className="button-panel">
            {buttons.map((btn, index) => (
                btn === ''
                    ? <div key={index} className="btn-empty"></div>
                    : <button
                        key={index}
                        className={getButtonClass(btn)}
                        onClick={() => onButtonClick(btn)}
                      >
                        {btn}
                      </button>
            ))}
        </div>
    );
}
export default ButtonPanel;
