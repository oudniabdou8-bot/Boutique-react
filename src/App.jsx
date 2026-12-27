import { useState } from "react";
import Header from "./composants/Header";
import Footer from "./composants/Footer";
import Section from "./composants/Section";
import ProductList from "./composants/ProductList";
import Produits from "./Data/Produits";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier((ancien) =>
      ancien.some((article) => article.id === produit.id)
        ? ancien
        : [...ancien, produit]
    );
  };

  return (
    <div className="app">
      <Header nombreArticles={panier.length} />
      <main>
        <Section titre="Nos produits">
          <ProductList Produits={Produits} ajouterAuPanier={ajouterAuPanier} />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;