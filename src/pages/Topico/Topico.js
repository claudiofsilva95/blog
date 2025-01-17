import './topico.css';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../services/fireStoreConnection';


const Topico = () => {

    const [posts, setPosts] = useState([]);

    const { topico } = useParams();

    useEffect(() => {
        const buscaPost = async () => {
            const postsCollection = await collection(db, topico);
            const postsSnapshot = await getDocs(postsCollection);
            const postsList = postsSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setPosts(postsList);
        };        

        buscaPost();
    }, [topico]);

    
    return (
        <main className='tema'>
            {posts.length === 0 ? (
                <p>Este Tópico ainda está vazio ou nenhum resultado foi encontrado...</p>
            ) : (

                <ul className='list-conteudos'>
                    {
                        posts.map(post => {

                            return (
                                <li key={post.id} className='grid-item'>
                                    <Link to={`/categoria/${topico}/${post.id}`}>

                                        <h2>{post.title}</h2>
                                        <p>{post.desc}</p>
                                    </Link>
                                </li>
                            )

                        })
                    }

                </ul>
            )}
        </main>
    )
}

export default Topico;