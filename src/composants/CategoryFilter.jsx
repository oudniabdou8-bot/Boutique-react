const CategoryFilter = ({ categories, categorieActive, onChoisir }) => {
  return (
    <div className="filtre">
      {["tous", ...categories].map((categorie) => (
        <button
          key={categorie}
          className={
            categorie === categorieActive
              ? "filtre__bouton filtre__bouton--actif"
              : "filtre__bouton"
          }
          onClick={() => onChoisir(categorie)}
        >
          {categorie === "tous" ? "Tous" : categorie}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;