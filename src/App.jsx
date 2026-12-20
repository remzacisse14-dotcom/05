
import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/contact';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import Form from './page/Form';
import Detail from './page/Detail';

export default function App() {
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  const [produits, setProduits] = useState([
    {
      id: 1,
      categorie: "INFORMATIQUE",
      nom: "Ordinateur Portable Pro 14",
      prix: "450 500 FCFA"
    },
    {
      id: 2,
      categorie: "PERIPHERIQUES",
      nom: "Ordinateur Portable Pro 14",
      prix: "450 000 FCFA"
    },
    {
      id: 3,
      categorie: "ACCESSOIRES",
      nom: "Clavier Mecanique Sans Fil",
      prix: "45 000 FCFA"
    }
  ]);

  function AjouterProduit(nouveauProduit) {
    setProduits([...produits, nouveauProduit]);
    setAfficherFormulaire(false);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">

        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex gap-6">
              <Link to="/">Accueil</Link>
              <Link to="/catalogue">Catalogue</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-4xl px-5 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />

            <Route
              path="/catalogue"
              element={
                afficherFormulaire ? (
                  <Form
                    onAnnuler={() => setAfficherFormulaire(false)}
                    onAjouter={AjouterProduit}/>
                  
                ) : (
                  <Catalogue
                    produits={produits}
                    onNouveau={() => setAfficherFormulaire(true)}
                  />
                )
              }
            />
            <Route
  path="/catalogue/:id"
  element={<Detail produits={produits} />}
/>

            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}
