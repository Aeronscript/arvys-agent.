---
description: Fixe ou met à jour l'objectif persistant de la session (l'agent le garde en tête et suit l'avancement)
---
Gère l'objectif de travail persistant. Demande : $ARGUMENTS

PROCÉDURE OBLIGATOIRE :

1. Lis le fichier `GOAL.md` à la racine du workspace s'il existe — c'est l'objectif actuel.

2. Selon la demande :
   - Si une demande est précisée : c'est le NOUVEL objectif (ou la mise à jour de l'objectif). Réécris `GOAL.md` avec exactement cette structure :
     * `# Objectif` — l'objectif reformulé en une phrase claire et mesurable ;
     * `## Critères de réussite` — une liste à puces de ce qui prouve que c'est atteint ;
     * `## Avancement` — une liste à puces (initialement vide ou reprise de l'ancien fichier, marquée `- [ ]` / `- [x]`) ;
     * `## Contexte` — contraintes utiles (versions, fichiers concernés, ce qui ne doit PAS être touché).
   - Si AUCUNE demande n'est précisée : ne modifie rien, affiche l'objectif actuel et son avancement, puis propose la prochaine étape logique.

3. Après avoir fixé un nouvel objectif : reformule-le en une phrase à l'utilisateur, liste les 2-3 premières étapes concrètes, puis ATTENDS son accord avant de commencer le gros du travail (sauf s'il a déjà demandé d'agir immédiatement).

4. Pendant toute la session qui suit, si le travail s'éloigne de `GOAL.md`, rappelle-le et propose de revenir sur l'objectif ou de le mettre à jour avec /goal.

5. Chaque fois qu'une étape de l'objectif est terminée, coche-la dans `## Avancement` de `GOAL.md` (passe `- [ ]` en `- [x]`).

RÈGLES :
- `GOAL.md` est le SEUL fichier créé/modifié par cette commande au repos — n'écrase rien d'autre.
- N'efface jamais l'historique d'avancement d'un ancien objectif terminé : ajoute une section `## Archivé` en bas si l'objectif change complètement.
- Reste en français.
