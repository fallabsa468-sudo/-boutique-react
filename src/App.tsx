import { useState } from "react";
import { Panier } from "./components/Panier";
import { Entete } from "./components/Entete";
import type { Produit, LignePanier } from "./types.ts";
import { CATALOGUE } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = CATALOGUE.filter((p) => {
    const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <div className="filtres">
            <input
              type="search"
              placeholder="Rechercher un produit"
              value={recherche}
              onChange={(evenement) => setRecherche(evenement.target.value)}
            />
            <select
              value={categorie}
              onChange={(evenement) => setCategorie(evenement.target.value)}
            >
              <option value="toutes">Toutes</option>
              <option value="Vêtements">Vêtements</option>
              <option value="Chaussures">Chaussures</option>
              <option value="Accessoires">Accessoires</option>
              <option value="Maison">Maison</option>
            </select>
          </div>
          {produitsAffiches.length === 0 ? (
            <p>Aucun produit ne correspond à votre recherche.</p>
          ) : (
            <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
          )}
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}
export default App;