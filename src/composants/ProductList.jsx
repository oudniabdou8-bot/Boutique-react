import ProductCard from "./ProductCard";

const ProductList = ({ Produits, ajouterAuPanier, favoris, basculerFavori }) => {
  if (Produits.length === 0) {
    return <p className="empty">Aucun produit</p>;
  }

  return (
    <div className="product-list">
      {Produits.map((Produit) => (
        <ProductCard
          key={Produit.id}
          title={Produit.title}
          price={Produit.price}
          thumbnail={Produit.thumbnail}
          discountPercentage={Produit.discountPercentage}
          stock={Produit.stock}
          onAjouter={() => ajouterAuPanier(Produit)}
          estFavori={favoris.includes(Produit.id)}
          onBasculerFavori={() => basculerFavori(Produit.id)}
        />
      ))}
    </div>
  );
};

export default ProductList;