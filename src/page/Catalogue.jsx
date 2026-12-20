
import { Link } from "react-router-dom";
export default function Catalogue({ produits, onNouveau }) {

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">

      <div className="flex items-center justify-between mb-6">

        <h1 className="text-3xl font-bold text-slate-900">
          Notre Catalogue
        </h1>

        <button
          onClick={onNouveau}
          className="bg-green-800 text-white px-4 py-2 rounded-lg"
        >
          + Nouvel article
        </button>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {produits.map((produit) => (
          <div
            key={produit.id}
            className="bg-white p-4 shadow-sm border border-slate-200 rounded-xl"
          >

            <p className="text-green-600 text-xs font-semibold mb-2">
              {produit.categorie}
            </p>

            <h2 className="font-bold text-slate-900 mb-2">
              {produit.nom}
            </h2>

            <p className="text-slate-600 text-sm mb-4">
              {produit.prix}
            </p>

            <Link
  to={`/catalogue/${produit.id}`}
  className="block text-center bg-slate-900 text-white w-full py-2 rounded-lg"
>
  Voir les détails
</Link>
          </div>
        ))}

      </div>
    </div>
  );
}
