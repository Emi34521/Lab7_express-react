import { useState } from 'react';
import Display from './components/Display';
import ButtonPanel from './components/ButtonPanel';
import './App.css';


function App() {
    const [input, setInput] = useState('');

    const handleButtonClick = (value) => {
        if (value === '=') {
            // Evaluate the expression
            try {
                setInput(eval(input).toString());
            } catch (error) {
                setInput('Error');
            }
        }
        //funciones nuevas AC y DEL para limpiar y eliminar el ultimo caracter respectivamente.
        else if (value === 'AC') {
            setInput('');
        }
        else if (value === 'DEL') {
            setInput(input.slice(0, -1));
        } 
        else if (value !== '') {
            setInput(input + value);
        }
    };

    return (
        <div className="calculator">
            <Display value={input} />
            <ButtonPanel onButtonClick={handleButtonClick} />
        </div>
    );
}

export default App;
