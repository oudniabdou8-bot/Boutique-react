import { useState } from "react";
import Header from "./composants/Header";
import Footer from "./composants/Footer";
import Section from "./composants/Section";
import ProductList from "./composants/ProductList";
import Panier from "./composants/Panier";
import CategoryFilter from "./composants/CategoryFilter";
import BarreRecherche from "./composants/BarreRecherche";
import FormulaireContact from "./composants/FormulaireContact";
import FormulaireCommande from "./composants/FormulaireCommande";
import Produits, { categories } from "./Data/Produits";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [merci, setMerci] = useState("");

  const produitsAffiches = Produits.filter(
    (p) =>
      (categorie === "tous" || p.category === categorie) &&
      p.title.toLowerCase().includes(recherche.toLowerCase())
  );

  const ajouterAuPanier = (produit) => {
    setMerci("");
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

  const confirmerCommande = (nom) => {
    setPanier([]);
    setMerci(`Merci ${nom}, votre commande est enregistrée`);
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
          <BarreRecherche recherche={recherche} onRecherche={setRecherche} />
          {produitsAffiches.length === 0 ? (
            <p>Aucun produit</p>
          ) : (
            <ProductList
              Produits={produitsAffiches}
              ajouterAuPanier={ajouterAuPanier}
              favoris={favoris}
              basculerFavori={basculerFavori}
            />
          )}
        </Section>
        <Section titre="Mon panier">
          <Panier articles={panier} onSupprimer={supprimerDuPanier} />
          {panier.length > 0 && (
            <FormulaireCommande onConfirmer={confirmerCommande} />
          )}
          {merci && <p>{merci}</p>}
        </Section>
        <Section titre="Contactez-nous">
          <FormulaireContact />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;