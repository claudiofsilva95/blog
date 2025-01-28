import { Link } from 'react-router-dom';
import './nav.css';
import { defaultThemes, temasRestante, options } from '../materia';
import { SlArrowDown } from "react-icons/sl";
import { useState, useEffect } from 'react';

const Nav = ({ ativo, setAtivo }) => {
    const [listaAtiva, setListaAtiva] = useState(false);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);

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

    // Atualiza a largura da tela sempre que a janela for redimensionada
    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        }

        window.addEventListener('resize', handleResize);
        
        // Limpeza do evento ao desmontar o componente
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <nav className='navigation'>
            <hr className='risk' />

            <ul className={`list ${ativo ? 'ativo' : 'desativado'} `}>
                {
                    screenWidth > 700 ? (
                        defaultThemes.map((option) => (
                            <li key={option}>
                                <Link onClick={teste} to={`/${option}/`}> {option} </Link>
                            </li>
                        ))
                    ) : (
                        options.map((option) => (
                            <li key={option}>
                                <Link onClick={teste} to={`/${option}/`}> {option}  </Link>
                            </li>
                        ))
                    )
                }

                {/* Só exibe o item "Mais Temas" quando a tela for maior que 700px */}
                {screenWidth > 700 && (
                    <li
                        onMouseEnter={handleMouseEnter}  // Ao passar o mouse no item "Mais Temas"
                        onMouseLeave={handleMouseLeave}  // Ao retirar o mouse do item "Mais Temas"
                    >
                        <Link>Mais Temas <SlArrowDown /></Link>
                    </li>
                )}
            </ul>

            {/* Lista escondida com temas restantes */}
            <ul 
                className={`lista-escondida ${listaAtiva ? '' : 'lista-escondida-desativada'}`}
                onMouseEnter={handleListMouseEnter}  // Ao passar o mouse sobre a lista
                onMouseLeave={handleListMouseLeave}  // Ao retirar o mouse da lista                
            >
                {
                    temasRestante.map((option) => (
                        <li key={option}>
                            <Link onClick={teste} to={`/${option}/`}> {option}  </Link>
                        </li>
                    ))
                }
            </ul>

        </nav>
    )
}

export default Nav;
