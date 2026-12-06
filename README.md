# Modèle de site : riad et maison d'hôtes

Un seul code pour tous les clients de la niche tourisme. Pour un nouveau client, on modifie **uniquement** `client.config.json` et les photos dans `public/images/`.

## Ce que contient le modèle

- Pages : accueil, chambres (une page par chambre), galerie, réservation, contact, mentions légales, confidentialité.
- SEO : pages HTML statiques, titre et description par page, balises Open Graph, données structurées Google (`BedAndBreakfast`), `sitemap.xml` et `robots.txt` générés automatiquement.
- Réservation : le formulaire enregistre la demande dans Firebase (collection `reservations`). Sans Firebase, il ouvre WhatsApp avec la demande déjà écrite.
- Loi 09-08 / CNDP : case de consentement, politique de confidentialité, bannière cookies.

## Nouveau client en 6 étapes

1. Copier ce dossier : `site-NOMCLIENT`.
2. Remplir `client.config.json` (nom, ville, couleurs, chambres, prix, contact, infos légales).
3. Mettre les photos dans `public/images/` (format .webp, largeur 1600 px maximum).
4. Créer le projet Firebase du client (un projet par client) depuis le compte Google de l'agence, activer Firestore, copier la configuration web dans `client.config.json` > `firebase`.
5. `npm install` puis `npm run build`.
6. `firebase deploy --project ID_DU_PROJET`, puis brancher le nom de domaine du client dans Firebase Hosting.

## Commandes

```
npm install      # une seule fois
npm run dev      # voir le site en local sur http://localhost:4321
npm run build    # générer le site dans dist/
```

## Prochaines étapes du modèle

- Tableau de bord du gérant (connexion, voir les réservations, modifier textes, prix et photos, bouton « Publier »).
- Copie automatique des réservations dans une Google Sheet.
- Email de confirmation (nécessite le plan Blaze, avec alerte de budget).
