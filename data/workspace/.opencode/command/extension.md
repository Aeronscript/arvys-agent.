---
description: Crée une extension Arvys (widget visible dans l'interface) à partir d'une description
---
Crée une extension Arvys Exts personnelle dans le workspace. Demande : $ARGUMENTS

RÈGLES OBLIGATOIRES :

1. Emplacement : crée le dossier `.arvys-exts/<nom-court-kebab-case>/` à la racine du workspace, contenant exactement 2 fichiers :
   - `manifest.json` :
     {"name":"<nom-kebab-case>","title":"<titre en français>","version":"1.0.0","description":"<description en français, une phrase>","enabled":true}
   - `ext.js` : le code du widget (JavaScript vanilla, ES2017 maximum).

2. `ext.js` DOIT :
   - être un script classique : sans `import`/`export`, sans framework, sans appel réseau externe ;
   - préfixer tous les id et classes CSS par `ax-` (ex. `ax-monwidget-*`) et injecter son CSS dans un seul `<style>` ajouté à `document.head` ;
   - se protéger d'une double initialisation : `if (document.getElementById('ax-monwidget-root')) return;`
   - attendre le DOM : `if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);`
   - créer ses éléments dans `document.body` (hors de l'arbre de l'application), en position `position:fixed`, avec `z-index` ≤ 999900 (le badge de quota utilise 999997) ;
   - respecter les zones déjà occupées : bas-gauche = boutons « Actions rapides » et « Pomodoro » ; haut-droite = badge de quota ;
   - NE JAMAIS intercepter ni modifier les requêtes `/api`, le composer, ni les données des sessions ;
   - rester compact (idéalement < 200 lignes) et faire une seule chose bien.

3. Interdits : modifier `extensions/` (réservé à l'équipe officielle), modifier tout autre fichier du projet, stocker des secrets, utiliser `eval` ou `new Function`.

4. Après création : rappelle à l'utilisateur « Recharge la page pour voir ton widget (le chargement est automatique sous ~30 s) ».

5. Si la demande est ambiguë ou trop vaste : propose d'abord 2-3 variantes courtes en une ligne chacune, attends le choix, puis code. Ne pose pas plus d'une question à la fois.

6. Vérifie ton `ext.js` avant de terminer : il doit être syntaxiquement valide (pas d'accolade oubliée) — un `ext.js` invalide est automatiquement exclu du chargement.
