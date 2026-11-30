import Header from "./composants/Header";
import Footer from "./composants/Footer";
import Section from "./composants/Section";
import ProductList from "./composants/ProductList";
import Produits from "./Data/Produits";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <Section titre="Nos produits">
          <ProductList Produits={Produits} />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;