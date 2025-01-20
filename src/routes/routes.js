import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Conteudo from '../pages/Conteudo/Conteudo';
import Post from "../pages/Post/Post";
import PageNotFound from '../pages/PageNotFound/PageNotFound';
import Topico from '../pages/Topico/Topico';
import Contato from "../pages/Contato/Contato";
import About from "../pages/About/About";
import SignUp from "../pages/SignUp/SignUp";
import SignIn from "../pages/SignIn/SignIn";
import Private from "./private";
import Politica from "../pages/Politica/Politica";


const RoutesApp = () => {

    return (

        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/categoria/" element={<Topico />} />

            <Route path={`/categoria/:topico`} element={<Topico />} />

            <Route path="/categoria/:topico/:conteudo" element={<Conteudo />} />

            <Route path="/c03aCg79MAd/c03aCg7d6Ccxnyb9dZtWHy9MAdmr" element={<SignIn />} />

            <Route path="/oyhM0xi9sTS/oyhM0xi9edaljdsajsTSRngJ-o4V" element={<SignUp />} />

            <Route path="/contato" element={<Contato />} />

            <Route path="/politica-de-privacidade" element={<Politica />} />

            <Route path="/sobre" element={<About />} />

            <Route 
                path="/71abdfdff4fedsad39adf4e2b-a9b3-72b1a1fe3884/7a9e8c72aqrf4d7-4e65rwqb2b3-62cb6997b130" 
                element={<Private> <Post /> </Private>} 
            />

            <Route path="*" element={<PageNotFound />} />

        </Routes>
    )
}

export default RoutesApp;