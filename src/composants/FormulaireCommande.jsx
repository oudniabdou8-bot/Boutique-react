import { useState } from "react";

const FormulaireCommande = ({ onConfirmer }) => {
  const [client, setClient] = useState({
    nom: "",
    adresse: "",
    telephone: "",
    paiement: "livraison",
  });

  const changer = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const envoyer = (e) => {
    e.preventDefault();
    onConfirmer(client.nom);
  };

  return (
    <form onSubmit={envoyer}>
      <input name="nom" value={client.nom} onChange={changer} placeholder="Nom" />
      <input name="adresse" value={client.adresse} onChange={changer} placeholder="Adresse" />
      <input name="telephone" value={client.telephone} onChange={changer} placeholder="Téléphone" />
      <select name="paiement" value={client.paiement} onChange={changer}>
        <option value="livraison">Paiement à la livraison</option>
        <option value="carte">Carte bancaire</option>
      </select>
      <button>Confirmer la commande</button>
    </form>
  );
};

export default FormulaireCommande;