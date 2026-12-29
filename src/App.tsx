import { useState } from "react";
import { Panier } from "./components/Panier";
import { Entete } from "./components/Entete";
import type { Produit, LignePanier } from "./types.ts";
import { CATALOGUE } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={CATALOGUE} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}
export default App;