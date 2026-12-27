import { formatPrix } from "../utils/format";

const Panier = ({ articles, onSupprimer }) => {
  if (articles.length === 0) {
    return <p className="empty">Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, article) => somme + article.price, 0);

  return (
    <div className="panier">
      <ul>
        {articles.map((article) => (
          <li key={article.id} className="panier__ligne">
            <span>{article.title}</span>
            <span>{formatPrix(article.price)}</span>
            <button onClick={() => onSupprimer(article.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
      <p className="panier__total">Total : {total.toFixed(2)} €</p>
    </div>
  );
};

export default Panier;