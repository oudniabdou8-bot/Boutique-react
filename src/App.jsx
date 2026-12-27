import { useState } from "react";
import Header from "./composants/Header";
import Footer from "./composants/Footer";
import Section from "./composants/Section";
import ProductList from "./composants/ProductList";
import Panier from "./composants/Panier";
import CategoryFilter from "./composants/CategoryFilter";
import Produits, { categories } from "./Data/Produits";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("tous");

  const produitsAffiches =
    categorie === "tous"
      ? Produits
      : Produits.filter((produit) => produit.category === categorie);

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
        <Section titre="Catégories">
          <CategoryFilter
            categories={categories}
            categorieActive={categorie}
            onChoisir={setCategorie}
          />
        </Section>
        <Section titre="Nos produits">
          <ProductList
            Produits={produitsAffiches}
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