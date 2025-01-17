import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import { useState } from "react";
import './cabecalho.css';

const Cabecalho = (  ) => {
    
    const [ativo, setAtivo] = useState(false);

    const isAtivo = () => {
      setAtivo(!ativo);      
    };


    return (
        <div className="app">
            <div className="cab">
                <Header ativo={ativo} isAtivo={isAtivo}/>
                <Nav ativo={ativo} setAtivo={setAtivo} />
            </div>
        </div>
    )
}

export default Cabecalho;