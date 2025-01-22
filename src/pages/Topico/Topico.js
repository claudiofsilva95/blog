import './topico.css';
import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../services/fireStoreConnection';

// Função para gerar slugs com substituição de caracteres especiais
const generateSlug = (title) => {
    return title
        .normalize('NFD') // Divide caracteres compostos
        .replace(/[\u0300-\u036f]/g, '') // Remove marcas de acentuação
        .toLowerCase() // Converte para letras minúsculas
        .replace(/\s+/g, '-') // Substitui espaços por hífens
        .replace(/[^\w-]+/g, ''); // Remove caracteres não alfanuméricos exceto hífens
};

const Topico = () => {
    const [posts, setPosts] = useState([]);
    const { topico } = useParams();

    useEffect(() => {
        const buscaPost = async () => {
            try {
                const postsCollection = collection(db, topico);
                const postsQuery = query(postsCollection, orderBy('createdAt', 'desc')); // Ordena pela data de criação em ordem decrescente
                const postsSnapshot = await getDocs(postsQuery);
                const postsList = postsSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setPosts(postsList);
            } catch (error) {
                console.error('Erro ao buscar posts:', error);
            }
        };

        buscaPost();
    }, [topico]);

    return (
        <main className='tema'>
            {posts.length === 0 ? (
                <p>Este Tópico ainda está vazio ou nenhum resultado foi encontrado...</p>
            ) : (
                <ul className='list-conteudos'>
                    {posts.map(post => {
                        const slug = generateSlug(post.title);
                        return (
                            <li key={post.id} className='grid-item'>
                                <Link to={`/${topico}/${slug}/`}>
                                    <h2>{post.title}</h2>
                                    <p>{post.desc}</p>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </main>
    );
};

export default Topico;
