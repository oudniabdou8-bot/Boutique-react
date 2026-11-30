import ProductCard from "./ProductCard";

const ProductList = ({ Produits }) => {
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
        />
      ))}
    </div>
  );
};

export default ProductList;