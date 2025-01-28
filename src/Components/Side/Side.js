import './side.css';
import { db } from '../../services/fireStoreConnection';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { useParams, Link } from 'react-router-dom';

// Função para gerar slugs com substituição de caracteres especiais
const generateSlug = (title) => {
    return title
        .normalize('NFD') // Divide caracteres compostos
        .replace(/[\u0300-\u036f]/g, '') // Remove marcas de acentuação
        .toLowerCase() // Converte para letras minúsculas
        .replace(/\s+/g, '-') // Substitui espaços por hífens
        .replace(/[^\w-]+/g, ''); // Remove caracteres não alfanuméricos exceto hífens
};

const Side = () => {
    const [recentPosts, setRecentPosts] = useState([]);
    const { topico } = useParams();

    const [ultimoTopico, setUltimoTopico] = useState('Física');

    useEffect(() => {
        if (!topico) {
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
                        const slug = generateSlug(post.title);
                        return (
                            <li key={post.id}>
                                <Link to={`/${ultimoTopico}/${slug}/`}>{post.title}</Link>
                            </li>
                        );
                    })
                ) : (
                    <li>Sem publicações recentes</li>
                )}
            </ul>
        </aside>
    );
};

export default Side;