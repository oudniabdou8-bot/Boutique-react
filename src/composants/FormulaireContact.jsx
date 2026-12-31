import { useState } from "react";

const FormulaireContact = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const envoyer = (e) => {
    e.preventDefault();
    setEnvoye(true);
    setNom("");
    setEmail("");
    setMessage("");
  };

  return (
    <form onSubmit={envoyer}>
      <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" />
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" />
      <button>Envoyer</button>
      {envoye && <p>Merci, votre message est envoyé</p>}
    </form>
  );
};

export default FormulaireContact;