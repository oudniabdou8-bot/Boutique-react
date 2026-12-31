const BarreRecherche = ({ recherche, onRecherche }) => {
  return (
    <input
      value={recherche}
      onChange={(e) => onRecherche(e.target.value)}
      placeholder="Rechercher un produit"
    />
  )
}

export default BarreRecherche