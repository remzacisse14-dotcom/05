
import { useState } from "react";

export default function Form({ onAnnuler, onAjouter }) {

  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("INFORMATIQUE");
  const [prix, setPrix] = useState("");
  const [description, setDescription] = useState("");

  function enregistrer(e) {
    e.preventDefault();

    const nouveauProduit = {
      id: Date.now(),
      nom: nom,
      categorie: categorie,
      prix: Number(prix).toLocaleString("fr-FR") + " FCFA",
      description: description
    };

    onAjouter(nouveauProduit);
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">

      <h2 className="text-2xl font-bold mb-6">
        Ajouter un nouvel article
      </h2>

      <form onSubmit={enregistrer} className="space-y-4">

        <div>
          <label className="block mb-2">Nom du produit</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2">Catégorie</label>
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>INFORMATIQUE</option>
            <option>PERIPHERIQUES</option>
            <option>ACCESSOIRES</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">Prix</label>
          <input
            type="number"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            required
            min="0"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onAnnuler}
            className="bg-slate-200 text-slate-700 px-5 py-3 rounded-lg"
          >
            Annuler
          </button>

          <button
            type="submit"
            className="bg-green-700 text-white px-5 py-3 rounded-lg"
          >
            Enregistrer l'article
          </button>

        </div>

      </form>
    </div>
  );
}
