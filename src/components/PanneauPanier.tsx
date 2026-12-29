import type { LignePanier } from "../types.ts";
import { formatPrix } from "../outils.ts";

type Props = {
  lignes: LignePanier[];
};

export function PanneauPanier({ lignes }: Props) {
  const total = lignes.reduce(
    (somme, l) => somme + l.produit.prix * l.quantite, 0
  );

  if (lignes.length === 0) {
    return (
      <aside>
        <h2>Mon panier</h2>
        <p>Panier vide.</p>
      </aside>
    );
  }

  return (
    <aside>
      <h2>Mon panier</h2>
      {lignes.map((l) => (
        <p key={l.produit.id}>
          {l.produit.nom} x {l.quantite} = {formatPrix(l.produit.prix * l.quantite)}
        </p>
      ))}
      <p><strong>Total : {formatPrix(total)}</strong></p>
    </aside>
  );
}