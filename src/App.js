import Footer from "./Components/Footer/Footer";

import { BrowserRouter } from "react-router-dom";
import RoutesApp from "./routes/routes";
import Cabecalho from "./Components/Cabecalho/Cabecalho";
import ScrollToTop from "./Components/ScrollToTop/ScrollToTop";
import AuthProvider from "./contexts/auth";

const App = () => {

  return (


    <BrowserRouter>
      <AuthProvider>

        <ScrollToTop />
        <Cabecalho />
        <RoutesApp />
        <Footer />

      </AuthProvider>
    </BrowserRouter>

  );
}

export default App;