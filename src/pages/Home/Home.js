import { Link } from 'react-router-dom';
import './home.css';
import { options } from '../../Components/materia';

const Home = () => {

    return (

        <main className="page-home">
            <ul className='grid'>

                {
                    options.map((option) => {
                        return (
                            <li key={option[0]} className='grid-item'>
                                <Link to={`/categoria/${option}`}>
                                    <h2>{option}</h2>
                                </Link>
                            </li>
                        )
                    })
                }
            </ul>

        </main>
    )
}

export default Home;