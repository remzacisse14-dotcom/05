
import { useParams, Link } from "react-router-dom";

export default function Detail({ produits }) {

  const { id } = useParams();

  const produit = produits.find(
    (p) => p.id === Number(id)
  );

  if (!produit) {
    return <p>Produit introuvable.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">

      <h1 className="text-3xl font-bold mb-6">
        Détails du produit
      </h1>

      <p className="text-green-600 font-semibold mb-2">
        {produit.categorie}
      </p>

      <h2 className="text-2xl font-bold mb-4">
        {produit.nom}
      </h2>

      <p className="text-xl font-semibold mb-4">
        {produit.prix}
      </p>

      <p className="text-slate-600 mb-6">
        {produit.description || "Aucune description disponible."}
      </p>

      <Link
        to="/catalogue"
        className="inline-block bg-slate-900 text-white px-5 py-3 rounded-lg"
      >
        Retour au catalogue
      </Link>

    </div>
  );
}
