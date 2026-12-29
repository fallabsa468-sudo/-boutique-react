import type { Produit } from "../types";
import { CarteProduit } from "./CarteProduit";

type Props = {
  produits: Produit[];
  onAjouter: (produit: Produit) => void;
};

export function Catalogue({ produits, onAjouter }: Props) {
  if (produits.length === 0) {
    return <p>Aucun produit.</p>;
  }

  return (
    <section className="grille">
      {produits.map((p) => (
        <CarteProduit key={p.id} produit={p} onAjouter={onAjouter} />
      ))}
    </section>
  );
}