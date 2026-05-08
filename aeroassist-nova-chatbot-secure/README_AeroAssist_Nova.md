# Note de sécurité Gemini

Cette version utilise une route backend `/api/gemini` pour éviter d'exposer la clé API Gemini dans le front-end.

Avant de déployer :
1. Supprimer l'ancienne clé API exposée.
2. Créer une nouvelle clé Gemini.
3. Ajouter la variable d'environnement `GEMINI_API_KEY` dans Vercel.
4. Redéployer le projet.

Voir : `GUIDE_DEPLOIEMENT_SECURISE.md`

---

# AeroAssist Nova — Chatbot Aéronautique Professionnel

<div align="center">

<img src="logo-latest-user.png" alt="AeroAssist Nova Logo" width="220">

**AeroAssist Nova** est une application web de chatbot aéronautique conçue pour répondre aux questions techniques, analyser des documents et assister l’utilisateur dans la compréhension de notions liées à l’aéronautique.

![HTML5](https://img.shields.io/badge/HTML5-Structure-orange?style=for-the-badge)
![CSS3](https://img.shields.io/badge/CSS3-Design-blue?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-Logic-yellow?style=for-the-badge)
![PDF.js](https://img.shields.io/badge/PDF.js-PDF%20Analysis-red?style=for-the-badge)
![Gemini](https://img.shields.io/badge/Gemini-AI%20Assistant-4285F4?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20Ready-success?style=for-the-badge)

</div>

---

## Présentation

**AeroAssist Nova** est un chatbot web moderne spécialisé dans le domaine aéronautique.  
Il permet à l’utilisateur de poser des questions, d’ajouter des documents, d’analyser des fichiers PDF ou images, et d’obtenir des réponses structurées dans une interface professionnelle.

Le projet est développé en **HTML, CSS et JavaScript** dans un seul fichier principal, ce qui le rend simple à tester, publier et héberger sur GitHub Pages, Netlify ou Vercel.

---

## Objectif du projet

L’objectif principal est de créer un assistant intelligent capable de :

- répondre à des questions aéronautiques ;
- expliquer des notions techniques de manière claire ;
- analyser des documents PDF contenant du texte ;
- accepter des images et fichiers joints ;
- garder un historique de conversation ;
- proposer une interface moderne, responsive et facile à utiliser.

---

## Fonctionnalités principales

### Authentification locale

L’application dispose d’un système de connexion et de création de compte :

- création de compte avec nom, email et mot de passe ;
- validation stricte du format email ;
- connexion utilisateur ;
- sauvegarde locale de la session ;
- historique séparé par utilisateur.

> Les comptes sont stockés localement dans le navigateur avec `localStorage`.

---

### Chatbot intelligent

Le chatbot peut répondre à différents types de questions :

- questions aéronautiques ;
- questions générales ;
- comparaisons ;
- explications simples ;
- architecture de projet ;
- analyse de documents ;
- correction et amélioration de textes.

Exemples de questions :

```text
Quel est l’avion le plus rapide ?
```

```text
Quelle est la différence entre un avion léger et un avion lourd ?
```

```text
Explique-moi le fonctionnement d’un moteur turbofan.
```

```text
Analyse le dernier document ajouté et donne-moi les points importants.
```

---

### Réponses aéronautiques spécialisées

Le chatbot contient une logique spécialisée pour plusieurs sujets :

- portance et traînée ;
- moteur turbofan ;
- avions légers et avions lourds ;
- Airbus A320 vs Boeing 737 ;
- ILS ;
- avions les plus rapides ;
- avions les plus lents ;
- architecture d’un chatbot aéronautique ;
- analyse de CV et documents.

---

### Intégration IA avec Gemini — version sécurisée

Le projet utilise une route backend **`/api/gemini`** pour générer les réponses avec Google Gemini sans exposer la clé API dans le code public.

Pour configurer l’IA :

1. Supprimer l’ancienne clé API exposée dans Google AI Studio.
2. Créer une nouvelle clé API Gemini.
3. Déployer le projet sur Vercel.
4. Dans Vercel, ajouter la variable d’environnement :

```text
GEMINI_API_KEY=ta_nouvelle_clé
```

5. Redéployer le projet.

> Important : ne mets jamais la clé API directement dans `index.html`, `script.js` ou dans un fichier public.

---

### Upload de fichiers

L’utilisateur peut ajouter des fichiers avec le bouton `+` :

- PDF ;
- images ;
- TXT ;
- Markdown ;
- CSV ;
- JSON ;
- DOC / DOCX.

---

### Analyse PDF

L’application utilise **PDF.js** pour lire les PDF contenant du texte.

Fonctionnalités :

- extraction de texte depuis un PDF ;
- analyse du dernier document ajouté ;
- résumé des points importants ;
- utilisation du contenu dans la réponse du chatbot.

> Les PDF scannés comme image nécessitent un système OCR pour être analysés correctement.

---

### Gestion des documents

L’application inclut un espace documents :

- affichage des fichiers ajoutés ;
- consultation des documents disponibles ;
- suppression de document ;
- analyse rapide d’un document.

---

### Historique de conversation

Chaque utilisateur possède un historique local :

- création de nouvelles conversations ;
- sauvegarde automatique ;
- recherche dans l’historique ;
- reprise d’une conversation ;
- suppression d’une session.

---

### Export

L’utilisateur peut exporter une conversation au format `.txt`.

Cette fonctionnalité est utile pour :

- garder une trace des échanges ;
- récupérer les réponses importantes ;
- intégrer le contenu dans un rapport ou une présentation.

---

### Design responsive

L’interface est adaptée à plusieurs tailles d’écran :

- ordinateur ;
- tablette ;
- téléphone ;
- affichage mobile corrigé ;
- sidebar responsive ;
- page login adaptée au mobile.

---

## Technologies utilisées

| Technologie | Rôle |
|---|---|
| HTML5 | Structure de l’application |
| CSS3 | Design, responsive, animations |
| JavaScript | Logique du chatbot et interactions |
| LocalStorage | Sauvegarde locale des comptes, documents et conversations |
| PDF.js | Extraction du texte des fichiers PDF |
| Gemini API | Génération de réponses IA avancées |
| GitHub Pages | Hébergement web statique |

---

## Structure du projet

```text
AeroAssist-Nova/
│
├── index.html              # Application principale
├── README.md               # Documentation du projet
├── favicon.png             # Icône navigateur
├── logo-latest-user.png    # Logo principal
└── logo-latest-icon.png    # Icône utilisée dans le chatbot
```

---

## Installation locale

Aucune installation complexe n’est nécessaire.

### Étapes

1. Télécharger le projet.
2. Ouvrir le dossier.
3. Double-cliquer sur :

```text
index.html
```

4. Créer un compte.
5. Commencer à utiliser le chatbot.

---

## Déploiement sur GitHub Pages

### 1. Créer un repository GitHub

Exemple :

```text
aeroassist-nova-chatbot
```

### 2. Envoyer les fichiers vers GitHub

Dans le dossier du projet :

```bash
git init
git add .
git commit -m "Initial commit - AeroAssist Nova"
git branch -M main
git remote add origin https://github.com/anas-iazza/aeroassist-nova-chatbot.git
git push -u origin main
```

### 3. Activer GitHub Pages

Dans GitHub :

```text
Settings → Pages
```

Choisir :

```text
Source : Deploy from a branch
Branch : main
Folder : / root
```

Puis cliquer sur **Save**.

### 4. Lien final

Le site sera disponible sous la forme :

```text
https://anas-iazza.github.io/aeroassist-nova-chatbot/
```

---

## Déploiement sur Netlify

Méthode rapide :

1. Aller sur Netlify.
2. Cliquer sur **Add new site**.
3. Choisir **Deploy manually**.
4. Glisser le dossier contenant `index.html`.
5. Netlify génère automatiquement un lien public.

---

## Points forts

- Interface moderne et professionnelle ;
- système de compte local ;
- chatbot spécialisé en aéronautique ;
- upload PDF et images ;
- extraction de texte PDF ;
- historique utilisateur ;
- responsive mobile ;
- possibilité d’intégrer Gemini ;
- déploiement simple sur GitHub Pages.

---

## Limites actuelles

| Limite | Explication |
|---|---|
| Authentification locale | Les comptes sont stockés dans le navigateur |
| API key visible côté client | À éviter en production |
| PDF scanné non lu | Nécessite un OCR |
| Pas de vraie base de données | Les données sont stockées avec LocalStorage |
| Pas de backend sécurisé | Recommandé pour une version avancée |

---

## Améliorations futures

Pour rendre le projet plus puissant, il est possible d’ajouter :

- backend avec FastAPI ou Node.js ;
- authentification sécurisée avec Firebase ou Supabase ;
- base de données PostgreSQL ;
- stockage cloud pour documents ;
- OCR pour PDF scannés ;
- système RAG avec FAISS ou ChromaDB ;
- réponses avec sources documentaires ;
- dashboard administrateur ;
- export PDF des conversations ;
- mode multilingue français / anglais / arabe.

---

## Architecture recommandée pour une version avancée

```text
Utilisateur
   ↓
Interface Web AeroAssist Nova
   ↓
Backend sécurisé
   ↓
Authentification
   ↓
Upload PDF / Image
   ↓
Extraction texte + OCR
   ↓
Base documentaire
   ↓
Moteur RAG
   ↓
API IA Gemini / OpenAI / Claude
   ↓
Réponse structurée à l’utilisateur
```

---

## Sécurité

Pour une version publique, il est recommandé de :

- ne pas exposer la clé API dans le fichier HTML ;
- utiliser un backend pour appeler l’API IA ;
- limiter la taille des fichiers uploadés ;
- valider le type des fichiers ;
- sécuriser l’authentification ;
- utiliser HTTPS ;
- éviter de stocker des données sensibles dans LocalStorage.

---

## Auteur

**IAZZA Anas**  
Étudiant en Génie Aéronautique et Technologies de l’Espace  
ENSA Safi

- GitHub : [anas-iazza](https://github.com/anas-iazza)
- Portfolio : [anas-iazza.github.io](https://anas-iazza.github.io)

---

## Licence

Ce projet est proposé dans un cadre pédagogique, technique et démonstratif.  
Il peut être amélioré, adapté et réutilisé selon les besoins du développeur.

---

## Note importante

AeroAssist Nova est un assistant d’aide et d’apprentissage.  
Les réponses générées doivent être vérifiées avant toute utilisation dans un contexte aéronautique réel, réglementaire, opérationnel ou critique.
