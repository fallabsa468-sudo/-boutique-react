import { useState } from "react";
import { PanneauPanier } from "./components/PanneauPanier";
import { Entete } from "./components/Entete";
import type { Produit, LignePanier } from "./types.ts";
import { CATALOGUE } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue";
import { ajouterAuPanier, nombreArticles } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={CATALOGUE} onAjouter={ajouter} />
        </section>
        <aside className="panier">
          <PanneauPanier lignes={panier} />
        </aside>
      </main>
    </>
  );
}
export default App;