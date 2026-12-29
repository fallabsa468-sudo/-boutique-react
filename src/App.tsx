import { useState } from "react";
import { PanneauPanier } from "./components/PanneauPanier";
import { Entete } from "./components/Entete";
import type { Produit, LignePanier } from "./types.ts";
import { CATALOGUE } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit) {
    const existe = panier.find((l) => l.produit.id === produit.id);
    if (existe) {
      setPanier(panier.map((l) =>
        l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l
      ));
    } else {
      setPanier([...panier, { produit, quantite: 1 }]);
    }
  }

  const nombreArticles = panier.reduce((total, l) => total + l.quantite, 0);

  return (
    <>
      <Entete nombreArticles={nombreArticles} />
      <Catalogue produits={CATALOGUE} onAjouter={ajouter} />
      <PanneauPanier lignes={panier} />
    </>
  );
}
export default App;