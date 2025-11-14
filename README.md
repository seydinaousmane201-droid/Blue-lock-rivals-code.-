# Site de codes - Blue Lock Rivals

## Contenu
- `index.html` : page principale
- `styles.css` : styles
- `script.js` : logique (localStorage, ajout admin, import/export)
- `README.md` : ce fichier

## Fonctionnement
- Les codes sont sauvegardés dans le navigateur (localStorage). Ils restent après fermeture et réouverture du navigateur.
- Mot de passe admin par défaut : `oussou2012` (modifie dans `script.js` si tu veux).
- Seul l'admin peut ajouter des codes via la zone "Admin".
- Les visiteurs peuvent copier un code en appuyant sur "Copier".
- Tu peux exporter et importer un fichier JSON de codes (utile pour sauvegarder / restaurer).

## Hébergement gratuit (recommandé)
1. Crée un dépôt GitHub.
2. Dépose les fichiers.
3. Active GitHub Pages dans les paramètres du dépôt (branch: `main`, folder: `/root`).
4. Ton site sera disponible en `https://<ton-nom>.github.io/<repo>/`

## Personnalisation
- Change le texte, le logo (ajoute une image dans le dossier et référence-la dans `index.html`).
- Pour une base de données en ligne (multi-admin + contributions), il faut un vrai backend (Firebase, Supabase ou un petit serveur). Dis-moi si tu veux ça plus tard.

Bonne chance ! 🚀
