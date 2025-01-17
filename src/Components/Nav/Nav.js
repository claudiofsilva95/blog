import { Link } from 'react-router-dom';
import './nav.css';
import { options } from '../materia';

const Nav = ({ ativo, setAtivo }) => {

    const teste = () => {
        setAtivo(false)
    }   

    return (
        <nav className='navigation'>
            <hr className='risk' />

            <ul className={`list ${ativo ? 'ativo' : 'desativado'} `}>

                {
                    options.map((option) => {
                        return (
                            <li key={option}>
                                <Link onClick={teste} to={`/categoria/${option}`}> {option} </Link>
                            </li>
                        )
                    })
                }
            </ul>
        </nav>
    )
}

export default Nav;