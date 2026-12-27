import { useState } from "react";
import Header from "./composants/Header";
import Footer from "./composants/Footer";
import Section from "./composants/Section";
import ProductList from "./composants/ProductList";
import Panier from "./composants/Panier";
import Produits from "./Data/Produits";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier((ancien) =>
      ancien.some((article) => article.id === produit.id)
        ? ancien
        : [...ancien, produit]
    );
  };

  const supprimerDuPanier = (id) => {
    setPanier((ancien) => ancien.filter((article) => article.id !== id));
  };

  const basculerFavori = (id) => {
    setFavoris((ancien) =>
      ancien.includes(id)
        ? ancien.filter((favori) => favori !== id)
        : [...ancien, id]
    );
  };

  return (
    <div className="app">
      <Header nombreArticles={panier.length} />
      <main>
        <Section titre="Nos produits">
          <ProductList
            Produits={Produits}
            ajouterAuPanier={ajouterAuPanier}
            favoris={favoris}
            basculerFavori={basculerFavori}
          />
        </Section>
        <Section titre="Mon panier">
          <Panier articles={panier} onSupprimer={supprimerDuPanier} />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;