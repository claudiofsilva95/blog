import './side.css';
import { db } from '../../services/fireStoreConnection';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { useParams } from 'react-router-dom';

const Side = () => {
    const [recentPosts, setRecentPosts] = useState([]);
    const { topico } = useParams();

    const [ ultimoTopico, setUltimoTopico ] = useState('Física');

    useEffect(() => {
        
        if(!topico) {
            setUltimoTopico('Física');
        } else {
            setUltimoTopico(topico);    
        }

        const fetchRecentPosts = async () => {                        

            try {
                // Referência à coleção de posts
                const postsRef = collection(db, ultimoTopico);

                // Consulta para obter as 5 últimas publicações, ordenadas por createdAt (decrescente)
                const q = query(postsRef, orderBy('createdAt', 'desc'), limit(5));

                // Obtém os documentos da consulta
                const querySnapshot = await getDocs(q);

                // Processa os documentos e armazena no estado
                const posts = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setRecentPosts(posts);
            } catch (error) {
                console.error("Erro ao obter as publicações:", error);
            }
        };        
        
        fetchRecentPosts();
    }, [topico, ultimoTopico]);

    return (
        <aside className='aside'>
            <h1>Publicações Recentes</h1>
            <ul className='lista-recentes'>
                {recentPosts.length > 0 ? (
                    recentPosts.map((post) => {
                        const option = post.content?.find(item => item.type === 'option')?.value || 'Sem tema';
                        return (

                            <li key={post.id}>
                                <a href={`/categoria/${option}/${post.id}`}>{post.title}</a>
                            </li>
                        )
                    })
                ) : (
                    <li>Sem publicações recentes</li>
                )}
            </ul>
        </aside>
    );
}

export default Side;