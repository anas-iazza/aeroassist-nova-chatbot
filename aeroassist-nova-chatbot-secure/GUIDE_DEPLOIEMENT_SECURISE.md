# Déploiement sécurisé sur Vercel

Cette version ne contient plus la clé Gemini dans le fichier `index.html`.

## Étapes importantes

1. Supprime l'ancienne clé exposée dans Google AI Studio.
2. Crée une nouvelle clé sur Google AI Studio.
3. Déploie ce dossier sur Vercel.
4. Dans Vercel, va dans :

`Settings → Environment Variables`

5. Ajoute :

- **Name** : `GEMINI_API_KEY`
- **Value** : ta nouvelle clé Gemini

6. Clique sur **Save**.
7. Redéploie le projet avec **Redeploy**.

## Pourquoi cette version est plus sécurisée ?

Avant, la clé API était visible dans le JavaScript public.  
Maintenant, le navigateur appelle seulement :

`/api/gemini`

La vraie clé est utilisée côté serveur via :

`process.env.GEMINI_API_KEY`

## Important

Ne remets jamais la clé API directement dans `index.html`, `script.js` ou dans un fichier public.
