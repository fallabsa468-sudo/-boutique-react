type Props = {
  recherche: string;
  categorie: string;
  onRechercheChange: (texte: string) => void;
  onCategorieChange: (categorie: string) => void;
};

export function BarreFiltres({ recherche, categorie, onRechercheChange, onCategorieChange }: Props) {
  return (
    <div className="filtres">
      <input
        type="search"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(evenement) => onRechercheChange(evenement.target.value)}
      />
      <select
        value={categorie}
        onChange={(evenement) => onCategorieChange(evenement.target.value)}
      >
        <option value="toutes">Toutes</option>
        <option value="Vêtements">Vêtements</option>
        <option value="Chaussures">Chaussures</option>
        <option value="Accessoires">Accessoires</option>
        <option value="Maison">Maison</option>
      </select>
    </div>
  );
}