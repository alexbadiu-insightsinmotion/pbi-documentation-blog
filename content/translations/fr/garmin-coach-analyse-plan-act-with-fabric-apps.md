---
title: "Garmin Coach - Analyser, planifier, agir avec les Fabric Apps"
date: 2026-12-23
tag: "fabricapps"
author: "Alex Badiu"
cover: "https://raw.githubusercontent.com/alexbadiu-insightsinmotion/PBI-Documentation/main/Images/28/cover-garmin-coach.png"
excerpt: "Il y a dix ans, à mon meilleur niveau, je courais 10 km en 46 minutes. Mon objectif aujourd'hui : 45. Sur terrain plat, 4:30 au kilomètre, tenu pendant dix kilomètres."
sourceFile: "Fabric Apps/28 - Garmin Coach - Analyse, plan, act with Fabric Apps.md"
sourceUrl: "https://github.com/alexbadiu-insightsinmotion/PBI-Documentation/blob/main/Fabric%20Apps/28%20-%20Garmin%20Coach%20-%20Analyse%2C%20plan%2C%20act%20with%20Fabric%20Apps.md"
enSlug: "garmin-coach-analyse-plan-act-with-fabric-apps"
---

<br>

**Il y a dix ans, à mon meilleur niveau, je courais 10 km en 46 minutes.** Mon objectif aujourd'hui : 45. Sur terrain plat, 4:30 au kilomètre, tenu pendant dix kilomètres.

Pourquoi maintenant ? J'ai déménagé dans une nouvelle ville, et c'était le moment d'un changement plus large : faire plus attention à ma santé. Et viser quelque chose que je n'ai jamais fait, un triathlon distance M en septembre 2027.

Des distances de natation que je n'ai jamais nagées. Des distances à vélo que je n'ai jamais roulées. Puis une course à pied. Les trois, dans une seule épreuve.

Je sais que c'est atteignable. Je sais aussi que c'est une affaire de régularité, pas de talent. Alors je me suis construit un coach qui n'oublie jamais : il lit mes données, planifie ma semaine, envoie la séance à ma montre et analyse la sortie à mon retour. Analyser, planifier, agir.

C'est parti.

### Du tableau de bord au coach

Tout a commencé petit. J'ai construit un tableau de bord d'entraînement avec Claude, surtout pour tester la fonctionnalité. Pour un petit cas d'usage, ça suffisait : mes données Garmin, lues en direct, sur une belle page.

Puis les Fabric Apps sont devenues disponibles pour tous. Une app pouvait désormais garder mes propres données, enregistrer ce que j'écris et servir des **[applications d'IA et d'agents](https://learn.microsoft.com/fabric/apps/overview)** à côté des graphiques. Il fallait que j'essaie.

Plus j'utilisais et ajustais l'app, plus je comprenais ce qui me manquait vraiment : **un accompagnement**. Je ne suis pas un athlète professionnel. Certains termes sur mon propre écran ne me disaient rien. Le découplage ? Le ratio de charge ? Qu'est-ce que j'en fais mardi ?

Je ne m'entraîne pas seul. Je nage avec un coach dans un club. Je cours deux fois par semaine avec mes collègues triathlètes, avec un coach là aussi.

Leurs retours sont un cadeau. Mais ils ne restent pas dans le temps. Une remarque après une séance de groupe a disparu le mois suivant, et personne ne voit ma natation, mon vélo et ma course sur la même page.

### L'ingénierie des données derrière

Le premier chantier, c'était les données, pas l'IA. Un conseil construit sur trois semaines d'historique, c'est une supposition.

1. **Ingestion.** Des notebooks Python dans Microsoft Fabric rapatrient deux ans d'historique Garmin dans OneLake : activités, tours, échantillons à la seconde, sommeil, VFC, Body Battery. J'ai utilisé une bibliothèque Garmin non officielle, alors j'ai lu la forme de chaque réponse avant d'écrire la moindre table.
2. **Bronze, Silver, Gold.** Les fichiers bruts arrivent en Bronze. Silver les nettoie et garde la trace GPS de chaque activité en extérieur. Gold les transforme en science de l'entraînement : charge, zones, forme et fatigue, phase d'entraînement.
3. **Corriger les erreurs de la montre.** À la piscine, ma montre coupe parfois une longueur en deux ou compte une poussée au mur comme une longueur. Mes vraies longueurs prennent environ 35 secondes. La montre en a enregistré à 7. Une limite fixe serait fausse le jour où je deviendrai plus rapide, alors la règle est relative : une longueur plus rapide que 65 % de l'allure médiane de la séance est une erreur de la montre. Silver garde la longueur mais lui donne le temps moyen de la séance, et la valeur brute reste en Bronze. Mon « meilleur 100 m » est passé d'un impossible 1:05 à un honnête 1:45.
4. **Un modèle sémantique.** Gold alimente un modèle sémantique en Direct Lake. Avant de lui faire confiance, je l'ai comparé au tableau de bord Claude. Les 11 KPI correspondaient sur cinq jours d'échantillon.
5. **Un rafraîchissement quotidien qui coûte quelques centimes.** À 6 h, une Logic App réveille la capacité Fabric, lance le chargement et la remet en pause. Environ 11 minutes de la plus petite capacité par jour, à environ 0,36 EUR de l'heure.

**Les données restent les miennes.** Elles vivent dans mon propre tenant Fabric. Mon jeton Garmin est dans Key Vault. Les traces GPS exactes alimentent les cartes de l'app et n'atteignent jamais un modèle.

### Une app faite pour un seul athlète

J'ai gardé le design du tableau de bord Claude et je l'ai porté dans une Fabric App. Les graphiques interrogent le modèle sémantique en DAX, et le coach lit ce que montrent les graphiques : nous regardons les mêmes chiffres. Chaque page répond à une question que je me pose vraiment. À quel point suis-je fatigué aujourd'hui ? Comment évolue ma forme vers le jour de la course ?

Quand quelque chose m'agace, je le corrige le soir même. Des libellés trop petits, un graphique trop chargé, un formulaire que je n'utilise jamais : disparus. Personne d'autre n'a besoin d'être d'accord.

### Le coach tourne sur mon PC

Je voulais un coach IA sans facture à chaque question et sans envoyer mes données de santé à un modèle dans le cloud. Alors le modèle tourne en local, sur mon propre GPU.

Mon premier choix était **Foundry Local**, le runtime local de Microsoft, avec gpt-oss-20b. Le 25 novembre, il ne fonctionnait pas sur ma machine. Les téléchargements des fournisseurs d'exécution CUDA et WebGPU renvoyaient HTTP 403, et la variante CPU ne se chargeait pas avec le SDK 2.5.0. La voie cloud était fermée aussi : ma demande de quota pour un petit modèle dans une région de l'UE a été refusée le même jour.

J'ai donc placé un petit proxy sur localhost devant le runtime, et l'app parle à ce proxy. Aujourd'hui, il pointe vers **Ollama avec qwen3.6:27b**. Quand Foundry Local fonctionnera, le changement tiendra en une commande, sans toucher à l'app.

Je n'ai pas choisi Qwen au feeling. J'ai fait passer les quatre mêmes scénarios de coach aux deux modèles, sur des données synthétiques.

| | qwen3.6:27b | gpt-oss-20b |
|---|---|---|
| Bon outil appelé | 4 sur 4 | 3 sur 4 |
| Seuil de course proposé | 3,29 m/s (correct) | 3,85 m/s (conversion d'allure fausse) |
| Temps de réponse | 9 à 29 s | 0,6 à 2,3 s |

gpt-oss était dix fois plus rapide. Mais une allure fausse est l'erreur la plus coûteuse qu'un coach puisse faire. **La justesse a battu la vitesse.**

> [!NOTE]
> Le modèle ne voit que des résumés : charge, allures, seuils, séances récentes. Chaque coordonnée est retirée avant qu'un résultat d'outil ne l'atteigne. Et il ne peut que proposer. Rien n'est enregistré ni envoyé sans mon clic.

### Du plan à la montre en un clic

C'est la partie qui a changé mes semaines.

Fin novembre, l'app comptait 18 sorties et 146,8 km depuis mi-septembre, avec un meilleur 5 km en 24:39. Le 29 novembre, le coach en a tiré un 10 km plat projeté en **51:24**. Soit 6:24 de l'objectif, en phase de construction, avec moins de 50 minutes comme premier jalon.

J'ouvre l'onglet **45m 10K** et je tape une ligne :

```text
Plan my week toward 45:00.
```

Le coach propose trois sorties. Ce jour-là : 5 × 1 km entre 4:49 et 4:57, un tempo de 2 × 10 minutes entre 5:06 et 5:15, et une sortie facile de 75 minutes. Les règles vivent dans le code, pas dans le prompt : trois sorties au plus, à 48 heures d'écart, des fractionnés jamais plus rapides que ce que ma phase permet.

Chaque séance arrive sous forme de carte avec un seul bouton, **« Ajouter à mon calendrier Garmin »**. Environ une minute plus tard, la séance est sur ma Forerunner 265.

Le coach peut aussi tracer le parcours. Un planificateur d'itinéraire tourne sur mon PC avec les données OpenStreetMap. Il connaît les distances, les montées et les portions de sentier. Il connaît aussi mon historique : d'où je pars d'habitude et quels chemins j'ai déjà courus.

Il adapte la boucle à la séance : une portion plate pour les fractionnés, une montée pour les côtes. Les routes passantes et les terrains privés lui coûtent cher. Quand je signale un endroit sur la carte comme interdit, passant ou dangereux, il le contourne la fois suivante. Mes commentaires après chaque sortie, sur le parcours comme sur mes jambes, arrivent aussi jusqu'au coach.

Demandez des « nouveaux chemins » et il s'éloigne de ce que je connais déjà. Dans une nouvelle ville, c'est comme ça que je découvre des routes et des sentiers, et mes sorties restent variées. Un clic de plus et le parcours se range sous Navigation sur la montre. Je ne recopie plus les allures dans Garmin Connect et je ne devine plus une boucle : le plan devient la sortie.

### L'Analyzer : des retours qui restent

Après chaque sortie, j'écris un court commentaire : ce que j'ai ressenti, l'effort de 1 à 10, à quoi ressemblait le parcours.

Ensuite, l'**Analyzer** prend le relais. C'est un second agent avec une seule mission : analyser la séance, ce qu'elle a apporté, ce qu'il faut améliorer, et comment elle s'inscrit dans le plan. Quand j'ouvre l'app, il analyse mes sorties récentes en arrière-plan, sans un clic.

Je peux discuter avec lui de la sortie affichée et lui demander ce que signifie un terme. Quand il dit quelque chose qui mérite d'être gardé, je l'enregistre comme rappel.

Chaque agent lit ces rappels avant de répondre : un conseil gardé le lundi oriente encore le plan le vendredi. C'est exactement ce qui manquait aux retours de mes coachs : **la mémoire**.

### Ce que ça a changé pour moi

Le plus grand changement, c'est la **régularité**. Chaque semaine commence avec un plan que je n'ai pas eu à construire. Chaque sortie se termine par une analyse que je n'ai pas eu à écrire. Chaque séance me rapproche un peu, et je le vois.

Comprenez-moi bien. **Un coach humain reste le meilleur de tous.** Pour la motivation, pour le groupe, pour l'exemple qu'il donne.

Mes agents ne remplacent ni mon coach de natation ni les sorties en groupe avec mes collègues. Ils gardent la trace de ce que ces séances laissent derrière elles : les statistiques, les plans, les retours, mes propres commentaires. Puis ils adaptent le plan.

**Essayez par vous-même :** pas besoin de toute ma pile pour commencer. Choisissez un objectif, rassemblez votre historique au même endroit, et demandez à un modèle local de planifier seulement la semaine suivante à partir de cet historique. Puis mettez cette semaine sur votre montre.

### Conclusion

✅ **Un objectif en tête.** 45:00 sur un 10 km plat, à 6:24, et un triathlon derrière.

✅ **Les données d'abord, en local.** Deux ans d'historique dans mon propre tenant, et un modèle sur mon propre PC.

✅ **Analyser, planifier, agir.** Un clic emmène un plan du coach jusqu'à la montre.

✅ **Des retours enregistrés.** L'Analyzer et les rappels donnent à mon entraînement une mémoire que mes coachs humains ne peuvent pas garder pour moi.

💬 Donnez votre avis dans le post LinkedIn.

### Je reviens bientôt ! ⌛
