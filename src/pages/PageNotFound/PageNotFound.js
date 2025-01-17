import React from 'react';
import { Link } from 'react-router-dom';
import './pageNotFound.css';

const PageNotFound = () => {
  return (
    <div className='container'>
      <h1 className='header-not-found'>404</h1>
      <p className='message'>Oops! A página que você está procurando não foi encontrada.</p>
      <Link className='link' to="/" >Voltar para a página inicial</Link>
    </div>
  );
};

export default PageNotFound;