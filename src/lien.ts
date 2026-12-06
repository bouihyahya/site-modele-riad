// Ajoute le préfixe du site (ex. /site-modele-riad sur GitHub Pages, rien sur le vrai domaine).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const lien = (chemin: string) => base + chemin;
