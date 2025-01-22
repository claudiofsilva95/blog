import { Link } from 'react-router-dom';
import './nav.css';
import { defaultThemes, temasRestante } from '../materia';
import { SlArrowDown } from "react-icons/sl";
import { useState } from 'react';

const Nav = ({ ativo, setAtivo }) => {

    const [listaAtiva, setListaAtiva] = useState(false);

    // Função para quando o mouse entra no item "Mais Temas"
    const handleMouseEnter = () => {
        setListaAtiva(true);
    }

    // Função para quando o mouse sai do item "Mais Temas"
    const handleMouseLeave = () => {
        setListaAtiva(false);
    }

    // Função para quando o mouse entra na lista escondida
    const handleListMouseEnter = () => {
        setListaAtiva(true);
    }

    // Função para quando o mouse sai da lista escondida
    const handleListMouseLeave = () => {
        setListaAtiva(false);
    }

    const teste = () => {
        setAtivo(false);
    }

    return (
        <nav className='navigation'>
            <hr className='risk' />

            <ul className={`list ${ativo ? 'ativo' : 'desativado'} `}>
                {
                    defaultThemes.map((option) => {
                        return (
                            <li key={option}>
                                <Link onClick={teste} to={`/${option}/`}> {option} </Link>
                            </li>
                        )
                    })
                }
                <li
                    onMouseEnter={handleMouseEnter}  // Ao passar o mouse no item "Mais Temas"
                    onMouseLeave={handleMouseLeave}  // Ao retirar o mouse do item "Mais Temas"
                >
                    <Link>Mais Temas <SlArrowDown /></Link>
                </li>
            </ul>

            <ul 
                className={`lista-escondida ${listaAtiva ? '' : 'lista-escondida-desativada'}`}
                onMouseEnter={handleListMouseEnter}  // Ao passar o mouse sobre a lista
                onMouseLeave={handleListMouseLeave}  // Ao retirar o mouse da lista
            >
                {
                    temasRestante.map((option) => {
                        return (
                            <li key={option}>
                                <Link onClick={teste} to={`/${option}/`}> {option}  </Link>
                            </li>
                        )
                    })
                }
            </ul>

        </nav>
    )
}

export default Nav;
