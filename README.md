# DoctoGreen - Réduction de l'impact écologique du service numérique de prise de rendez-vous médical

Thomas CHARPENTIER
Alexis ZOTT

## Choix du sujet

Pour nous, le droit d’accès à la santé est un droit fondamental. La problématique des “déserts médicaux” ne cessent d’augmenter en France rendant l’accès à un professionnel de santé beaucoup plus compliqué. Selon nous, il est d’une grande importance d’avoir une facilité de pouvoir prendre rendez-vous avec un professionnel de santé proche et habilité à prendre en charge nos soucis médicaux.

En moyenne, 17 millions de rendez-vous sont pris par mois sur la plateforme principale de rendez-vous médicaux Doctolib. (Source : Doctolib)

## Utilité sociale

A une époque où la situation médicale est de plus en plus tendue et où il y a des pénurie de médecin, les aider à optimiser leur temps pour qu’un maximum de patient puissent être soigné est primordial. La santé est un sujet qui concerne tout le monde, toutes les zones géographiques et toutes les tranches d’âges, c’est donc un enjeux très important.

Les applications de prises de rendez-vous médical permettent également aux patients d’avoir une réduction de stress (anxiété des appels téléphoniques par exemple), de pouvoir s’organiser plus efficacement en pré visualisant et choisissant eux-mêmes les créneau disponible. C’est un gain de temps précieux pour les deux parties.

## Effets de la numérisation

L’effet de la numérisation de la prise de rendez-vous médicaux a entraîné une substitution partielle du contact humain entre les secrétariats médicaux et les patients, réduisant les déplacements des patients et les communications téléphoniques.

Cette numérisation a permis d’accéder en tout temps à la possibilité de prendre rendez-vous et d’accéder à une cartographie de l’ensemble des professionnels de santé aux alentours. Cependant, cette diminution du contact avec les secrétariats médicaux a des conséquences, dans un premier temps, il y a les personnes qui sont néophytes ou qui n’ont pas accès au numérique auront beaucoup plus de difficulté à prendre rendez-vous, dans un second temps, le personnel des secrétariats médicaux étaient formées à qualifier l’urgence des situations des rendez-vous, ce que l’algorithme de Doctolib n’est pas en capacité de faire.

L’application la plus populaire en France estime avoir 17 millions de rendez-vous pris en ligne par mois. Malgré la facilitation de la prise de rendez-vous, il n’y a pas eu d’effet rebond car il y a un plafond qui correspond au nombre de médecins, qui stagne voire décroît. La plateforme à permis d’optimiser les plannings, remplir les annulations et la réduction de la friction de la prise de rendez-vous (prendre rendez-vous quand on veux, ou on veux, pour le motifs qu’on veut.

D’un côté les plateformes de rendez-vous médical ont permis de réduire les déplacements superflues comme pour la prise de rendez-vous, de réduire la consommation de papier et d'encre grâce à la dématérialisation. Mais de l’autre côté, tout cela nécessite maintenant des serveurs, l’utilisation de datacenters pour stocker les données, une augmentation de la consommation électrique et si on remonte la chaîne cela nécessite l'extraction de métaux rares et la fabrication de composants électroniques pour les terminaux utilisés.

## Scénarios d’usage et impacts

Nous faisons l’hypothèse que l’application peut être consultée à n’importe quel moment de la journée.

## Scénario : “Consulter un médecin généraliste”

- Le patient se rend sur la page de son médecin traitant généraliste (donc sans passer par un moteur de recherche).
- Il consulte les créneaux disponibles pour un rendez-vous, mais aucun ne lui correspond.
- Il revient à la page d’accueil.
- Il cherche un autre médecin avec le moteur de recherche.
- Il choisit un autre médecin généraliste et consulte ses créneaux.

## Scénario : “Consulter les informations d’un dentiste”

- Le patient ouvre la liste des dentistes dans sa zone
- Le patient ouvre la page d’un dentiste qui l’intéresse.
- Il consulte les informations disponibles
- Il revient sur la liste des dentistes
- Ouvre un autre profil de dentiste et consulte ses informations

## Impact de l'exécution des scénarios auprès de différents services concurrents

L'EcoIndex d'une page (de A à G) est calculé (sources : GreenIT) en fonction du positionnement de cette page parmi les pages mondiales concernant :

- le nombre de requêtes lancées,
- le poids des téléchargements,
- le nombre d'éléments du document.

Nous avons choisi de comparer l'impact des scénarios sur les services de prises de rendez-vous médicaux : Doctolib, Maiia, Keldoc et ClickDoc, qui sont des services de rendez-vous médicaux en France.

|                       **Scénario**                        | **Service** | **Score** | **Classe** |                                           **Détails**                                            |
| :-------------------------------------------------------: | :---------: | :-------: | :--------: | :----------------------------------------------------------------------------------------------: |
|       Scénario 1 : Consulter un médecin généraliste       |  Doctolib   |    21     |    F 🟥    |   Docteur généraliste A : 28 (E)<br>Liste docteurs : 17 (F)<br>Docteur généraliste B : 19 (F)    |
|                                                           |    Maiia    |    20     |    F 🟥    |   Docteur généraliste A : 14 (F)<br>Liste docteurs : 26 (E)<br>Docteur généraliste B : 21 (F)    |
|                                                           |   KelDoc    |    56     |    C 🟨    |   Docteur généraliste A : 60 (C)<br>Liste docteurs : 52 (D)<br>Docteur généraliste B : 56 (C)    |
|                                                           |  ClickDoc   |    25     |    E 🟧    |   Docteur généraliste A : 30 (E)<br>Liste docteurs : 15 (F)<br>Docteur généraliste B : 32 (E)    |
| Scénario 2 : <br>Consulter les informations d’un dentiste |  Doctolib   |    33     |    E 🟧    | Liste dentiste : 33 (E)<br>Dentiste A : 60 (C)<br>Liste dentiste : 26 (E)<br>Dentiste B : 16 (F) |
|                                                           |    Maiia    |    25     |    E 🟧    | Liste dentiste : 16 (F)<br>Dentiste A : 30 (E)<br>Liste dentiste : 19 (F)<br>Dentiste B : 35 (E) |
|                                                           |   Keldoc    |    60     |    C 🟨    | Liste dentiste : 60 (C)<br>Dentiste A : 52 (D)<br>Liste dentiste : 63 (C)<br>Dentiste B : 57 (C) |
|                                                           |  ClickDoc   |    23     |    F 🟥    | Liste dentiste : 31 (E)<br>Dentiste A : 15 (F)<br>Liste dentiste : 31 (E)<br>Dentiste B : 17 (F) |

Tab.1 : Mesure de l'EcoIndex moyen de services de prise de rendez-vous médicaux.

Les mesures de l'impact moyen de ces services (cf. Tab. 1) révèlent des classes EcoIndex très faibles pour les trois services Doctolib, Maiia et ClickDoc (E ou F). Dans l’ensemble, on voit que Keldoc possède un meilleur score, mais est le plus petit service des quatre.

Leur mauvais score est dû notamment à :

- Beaucoup de domaines différents
- Beaucoup d'appels de requêtes HTTP pour différents services
- Des ressources statiques
- Une vingtaine de fichiers CSS à charger

Sur les sites, le cache permet de grandement améliorer le score. Pour améliorer le score sans le cache, il faut surtout optimiser le site en réduisant le nombre de requêtes HTTP pour différents services et réduire le nombre de fichiers CSS. Keldoc permet d'avoir un meilleur score car il n'envoie pas de requêtes de pub ou de tracker, il est plus petit et possède moins de fonctionnalitées.

## Modèle économique

Comme nous l'avons vu dans la section précédente, les mauvais scores EcoIndex de Doctolib, Maiia et ClickDoc viennent en grande partie de choix de conception : multiplication des domaines, nombreuses requêtes HTTP, et une vingtaine de fichiers CSS. Keldoc, qui n'envoie ni requêtes publicitaires ni traceurs et propose moins de fonctionnalités, obtient le meilleur score. Ces choix sont liés au modèle économique de chaque service.

Notons d'abord que le marché de la prise de rendez-vous médicaux en ligne est concurrentiel de droit, mais pas de fait. N'importe quel éditeur peut entrer sur le marché, et il existe une dizaine de solutions. Pourtant, Doctolib domine largement. La plateforme revendique plus de 400 000 professionnels de santé abonnés et une présence dans plusieurs pays européens. La domination de Doctolib s'explique simplement par le fait que les patients vont sur la plateforme où se trouvent le plus de praticiens, et les praticiens s'abonnent à la plateforme où se trouvent le plus de patients.

\- un accès gratuit pour les patients (recherche, consultation des créneaux, prise de rendez-vous) ;  
\- un abonnement mensuel payé par les professionnels de santé, avec des modules optionnels.

| Service  | Offre de base                                                           | Modules complémentaires                                                                                                                    |
| :------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Doctolib | Agenda; Prise de RDV en ligne 24h/24; Rappels SMS/mail; Liste d’attente | Logiciel Doctolib Médecin; Téléconsultation; Assistant de consultation IA ;Assistant téléphonique IA; Aide à la prescription; Vidal Expert |
|  Maiia   | Agenda; Prise de RDV en ligne 24h/24; Rappels SMS/mail; Espace patient  | Logiciel Maiia Médecin; Téléconsultation / télésoin; Secrétariat IA ;Téléexpertise Maiia Compta; Maiia Bilan; Messagerie Maiia Connect     |
| Clickdoc | Agenda en ligne; Prise de RDV en ligne; Rappels SMS                     | Téléconsultation; Télésecrétariat; Assistant de consultation IA; Assistant téléphonique IA                                                 |
|  Keldoc  | Agenda; Prise de RDV en ligne; Visibilité en ligne; Rappels SMS         | RDV en téléconsultation; Portail Praticiens; Portail Patients; Référencement Pages Jaunes                                                  |

Tab. 2 : Offre des services de prise de rendez-vous médicaux.

Certains acteurs se démarquent avec les modules complémentaires apportés ainsi que les prix mais aussi par le nombre de patient moyen utilisant la plateforme.

L’étude de l’offre des services de prises de rendez-vous médicaux nous a permis d’identifier qu’il n’existe qu’une seule source de revenus qui est l’offre Premium, qui parfois est accompagnée de modules complémentaires.

| Source possible de revenus | Montant unitaire | Quantité nécessaire pour financer un salaire |
| :------------------------- | :--------------- | :------------------------------------------- |
| Abonnement premium         | 69 €             | 50,8                                         |

Tab. 3 : Source de revenus possibles pour le service d'une plateforme de rendez-vous médicaux.

Basé sur l'abonnement mensuel de Maiia (https://www.getapp.fr/software/161411/maiia)  
Basé sur le coût total employeur du salaire médian 2026 soit 3507€ environ (source : URSSAF).

Par conséquent, pour réduire l’impact écologique, nous proposons de :

- Travailler l'optimisation des fichiers CSS
- Travailler l'optimisation des requêtes HTTP
- Travailler l'optimisation du nombre de domaines

## Maquette de l'interface et échantillon de données

Au vu des différents services comparés, des exigences environnementales données plus haut et des scénarios mis en place, nous allons définir pour notre prototype une maquette de l'interface et un échantillon de données réalistes.

Selon les standards du Web, nos « écrans » sont la représentation HTML des types de ressources du domaine :

- Un annuaire des praticiens (avec une HTTP-URI qui a pour chemin `/`) ou plus spécifiquement avec une barre de recherche permettant un affichage plus précis (avec pour chemin `/?search={type||name}`),
- Un praticien en particulier (avec pour chemin `/{id}`

![Maquette de l'annuaire des praticiens](./docs/mockup_1.png)
**Fig. 1**: Maquette de l'interface du prototype : Annuaire des praticiens.

![Maquette de l'annuaire des praticiens](./docs/mockup_2.png)
**Fig. 2**: Maquette de l'interface du prototype : Profil d'un praticient.

Pour des raisons de respect des droits d'auteurs, nous utilisons des données générées (avec [`dummy-json`](https://github.com/webroo/dummy-json/blob/master/README.md)).
Bien que fictives, ces données correspondent à la structure des services concurrents : les praticiens ont un nom, un type de pratique, une description, ainsi que des créneaux occupés par des patients qui ont un nom.(voir [modèle de données](https://github.com/UTT-GL03/DoctoGreen/blob/main/praticien_data.hbs)).

# Implémentation du scénario prioritaire

## Étape de prototypage : Données chargées de manière statique

Pour cette première version du prototype (v1.0.0) :

- l'échantillon de données est encore chargé dans le code de manière statique,
- les fonctionnalités implémentés ne sont que celles nécessaires pour suivre le scénario prioritaire ("Rechercher un médecin et afficher ses informations").

Ce scénario nécessite de pouvoir naviguer entre deux types de pages : la page d'accueil avec la barre de recherche et la liste des médecins et les pages des détails des médecins.

## Page d'accueil

Nous avons développé la page d'accueil pour que ça affiche la liste des médecins comme prévu par la maquette mais également une barre de recherche qui filtre les médecins.

![Screenshot de l'accueil](./docs/accueil_screenshot.png)

On a choisi de partir avec Picocss pour avoir une mise en page très basique et légère.

Pour la liste des médecins nous avons choisit d'afficher uniquement les informations essentiel à savoir :

- Nom et prénom
- Type de médecin
- Description rapide de ce qu'il fait
- Créneaux déjà pris

On a choisi de ne pas mettre la photo des médecins dans cette liste car ce n'est pas utile, cela alourdirait grandement la page pour rien. Cependant elle reste visible avec la page de détails du médecin.

|                       | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
| :-------------------- | :------- | :---------- | :------------ | :------- | :--------------------- |
| Mode "développement"  | 52 🟨 C  | 1,96 gCO2e  | 446           | 25       | 5630                   |
| Mode "pré-production" | 87 🟪 A  | 1,27 gCO2e  | 442           | 5        | 109                    |

Tab.4 : Évaluation de l'impact entre le mode développement et pré-build sur la page d'accueil.

## Page des détails des médecins

Les pages des médecins ont pour HTTP-URI /{id}. Chaque médecin possède un ID unique.

De même que précédemment, nous avons tenté d'implémenter cette page conformément à ce que prévoyait la maquette.

![Screenshot des détails des médecins](./docs/details_screenshot.png)

|                          | EcoIndex | GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko) |
| :----------------------- | :------- | :---------- | :------------ | :------- | :--------------------- |
| 1. Docteur généraliste A | 93 🟪 A  | 1,14 gCO2e  | 66            | 5        | 110                    |
| 2. Liste docteurs        | 87 🟪 A  | 1,27 gCO2e  | 442           | 5        | 109                    |
| 3. Docteur généraliste B | 93 🟪 A  | 1,14 gCO2e  | 57            | 6        | 110                    |

Tab.5 : Évaluation de l'impact du scénario “Consulter un médecin généraliste”.

On remarque que l'éco-index est très haut, cela est normal car les données sont chargées de manière statique. Mais on remarque que le nombre de requêtes et la taille de la page sont très inférieures à celles des services concurrents.

Si on arrive à garder l'EcoIndex à A une fois le site déployé, cela montrerait que notre site pollue moins que ceux des services concurrents tout en offrant le même service principal.

## Étape de prototypage : Données statiques chargées de manière dynamique

Pour cette nouvelle version du prototype (`v1.0.1`), identique du point de vue fonctionnel, les données (toujours statiques) sont désormais chargées par le _frontend_ à travers le réseau immédiatement après un premier affichage à vide. Ce comportement, plus réaliste, n'a pour effet qu'une requête supplémentaire par page affichée.

Concernant l'évaluation de l'impact environnemental du scénario, par rapport au tableau précédent (cf. Tab.5), à l'exception du nombre de requêtes qui est incrémenté de 1, les résultats sont strictement identiques.

## Mesures de la consommation énergétique lors du passage à l'échelle

Maintenant que notre prototype est réaliste en termes de nombre de requêtes, nous pouvons simuler les effets du "passage à l'échelle".

Dans le cas d'un service de prise de rendez-vous médical et dans le cadre des fonctionnalités comme la recherche en de médecin en ligne et la prise de rendez-vous, l'augmentation de la quantité des données à traiter ne viendra pas de l'augmentation du nombre de patient.
Par contre, il est nécessaire d'avoir accès aux plannings des médecins pour pouvoir prendre rendez-vous.

Le volume des rendez-vous pris sera la principale évolution de notre système, contrairement aux nombres de médecins qui lui peut évoluer occasionnellement. Étant donné que nous stockons tous les rendez-vous pris, cela dépendra du nombre de rendez-vous pour chaque médecin.

### Évolution de l'EcoIndex lors du passage à l'échelle

Produites désormais de manière automatique lors de l'intégration continue, les mesures nécessaires à la production de l'EcoIndex et la simulation du passage à l'échelle retraduisent bien (cf. Tab.6) la très forte augmentation du poids des téléchargements (qui passent d'environ 110 ko à plus de 4 Mo), mais aussi l'augmentation du nombre d'éléments du DOM, particulièrement sur la page listant les docteurs.

|                          | EcoIndex                        | GES (gCO2e)              | Taille du DOM          | Requêtes           | Taille de la page (ko)  |
| :----------------------- | :------------------------------ | :----------------------- | :--------------------- | :----------------- | :---------------------- |
| 1. Docteur généraliste A | <del>93 🟪 A </del><br/>69 🟩 B | <del>1,14</del><br/>1,62 | <del>66</del><br/>240  | <del>5</del><br/>6 | <del>110</del><br/>4021 |
| 2. Liste docteurs        | <del>87 🟪 A </del><br/>51 🟨 C | <del>1,27</del><br/>1,98 | <del>442</del><br/>689 | <del>5</del><br/>4 | <del>109</del><br/>4010 |
| 3. Docteur généraliste B | <del>93 🟪A </del><br/>73 🟩 B  | <del>1,14</del><br/>1,54 | <del>57</del><br/>119  | <del>6</del><br/>4 | <del>110</del><br/>4010 |

**Tab.6**: Effet du passage à l'échelle sur l'impact du scénario "Consulter la liste et les profils de docteurs" dans le prototype v1.0.1.

On pourrait s'étonner que la baisse de l'EcoIndex soit beaucoup plus forte pour la page de la liste des docteurs (passant de la note A à C) que pour la page d'un profil individuel (restant en note B), alors que l'augmentation du poids des téléchargements est analogue dans les deux cas.

Ceci s'explique par le fait que l'EcoIndex vise à évaluer un impact global, incluant une part de la fabrication et de la fin de vie des terminaux, et que cette part augmente de façon proportionnelle avec le nombre d'éléments de la page (le DOM atteignant 442 éléments pour la liste, contre seulement 119 à 240 pour les profils individuels).

### Mesure de la consommation énergétique liée à la consultation

Le logiciel GreenFrame est capable d'estimer, pour les différents composants de l'architecture, la consommation énergétique :

- du CPU (à partir du temps de calcul),
- de la mémoire vive (à partir de la taille des données mémorisées),
- du disque (à partir de la taille des données lues et écrites),
- du réseau (à partir de la taille des données reçues et envoyées),
- pour le navigateur uniquement, de l'écran (à partir du temps d'exécution du scénario).

| (a)         | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh)        | screen (Wh)        | total (Wh) |
| ----------- | -------- | -------- | --------- | ------------------- | ------------------ | ---------- |
| Navigateur  | 0.0029   | 0.000065 | 0.0       | <mark>0.0026</mark> | <mark>0.077</mark> | 0.082      |
| Serveur Web | 0.000025 | 0.000014 | 0.0       | <mark>0.0022</mark> | 0.0                | 0.0023     |

| (b)         | cpu (Wh)  | mem (Wh) | disk (Wh) | network (Wh)        | screen (Wh)        | total (Wh) |
| ----------- | --------- | -------- | --------- | ------------------- | ------------------ | ---------- |
| Navigateur  | 0.0013    | 0.000057 | 0.0       | <mark>0.0025</mark> | <mark>0.072</mark> | 0.076      |
| Serveur Web | 0.0000098 | 0.000013 | 0.0       | <mark>0.0022</mark> | 0.0                | 0.0023     |

**Tab.7**: Estimation de la consommation énergétique de la consultation de la liste des praticiens (premier tableau) et du profil d'un praticien(second tableau).

Les résultats (cf. Tab.7) montrent que le serveur web consomme autant pour la liste des 110 praticiens que pour le profil d'un seul praticien. Afficher beaucoup de données n'a donc presque aucun coût pour le serveur.

L'essentiel de la consommation vient de l'écran du client : plus de 90 % du total, dans les deux cas. Cette valeur dépend du temps passé sur la page. Une page longue à lire garde donc l'écran allumé plus longtemps, ce qui augmente la consommation de façon indirecte.

Le réseau du client et du serveur ainsi que le processeur du navigateur pèsent chacun très peu (environ 0,002 à 0,003 Wh).

### Impact de la consultation des praticiens

Pour mesurer l'impact énergétique de l'application (`v2.0.0`), nous avons exécuté deux scénarios :

- la consultation de la liste des praticiens,
- la consultation du profil d'un praticien.

L'application repose sur un serveur web statique, qui fournit le code de l'interface et sur une base de données.

| (a)             | cpu (s)           | screen (s) | mem (B)              | disk (B) | network (B)          |
| --------------- | ----------------- | ---------- | -------------------- | -------- | -------------------- |
| Navigateur      | <mark>1,91</mark> | 30,5       | 1,72e+8              | 0,00     | <mark>4,41e+6</mark> |
| Serveur Web     | 0,000272          | 0,00       | 5,99e+6              | 0,00     | 3,95e+5              |
| Base de données | 0,105             | 0,00       | <mark>1,32e+8</mark> | 0,00     | <mark>4,02e+6</mark> |

| (b)             | cpu (s)  | screen (s) | mem (B)              | disk (B) | network (B) |
| --------------- | -------- | ---------- | -------------------- | -------- | ----------- |
| Navigateur      | 0,132    | 17,7       | 1,32e+8              | 0,00     | 4,29e+5     |
| Serveur Web     | 0,000232 | 0,00       | 6,00e+6              | 0,00     | 3,95e+5     |
| Base de données | 0,0434   | 0,00       | <mark>1,25e+8</mark> | 0,00     | 2,66e+4     |

**Tab.1**: Utilisation des ressources par l'application, lors de la consultation de la liste des praticiens (premier tableau) et du profil d'un praticien (second tableau).

La comparaison des deux scénarios (cf. Tab.1) met en évidence plusieurs points (pour les valeurs significatives) :

- la quantité de données chargées par le client est 10 fois plus importante pour la liste que pour un profil et 91% de ces données proviennent du serveur d'API,
- la base de données transmet 150 fois plus de données pour la liste que pour un profil,
- la charge du CPU sur le client est 14 fois plus élevée pour la liste que pour un profil,
- le serveur web statique transmet la même quantité de données (environ 400 ko, le code de l'interface) dans les deux scénarios,
- la base de données utilise beaucoup de mémoire vive (environ 22 fois la quantité nécessaire au serveur web), quel que soit le scénario.

| (a)             | cpu (Wh)           | mem (Wh)  | disk (Wh) | network (Wh)       | screen (Wh)       | total (Wh) |
| --------------- | ------------------ | --------- | --------- | ------------------ | ----------------- | ---------- |
| Navigateur      | <mark>0,024</mark> | 0,00011   | 0,0       | <mark>0,023</mark> | <mark>0,12</mark> | 0,17       |
| Serveur Web     | 0,0000048          | 0,0000053 | 0,0       | 0,0020             | 0,0               | 0,0020     |
| Base de données | 0,0018             | 0,00012   | 0,0       | <mark>0,021</mark> | 0,0               | 0,023      |

| (b)             | cpu (Wh)  | mem (Wh)  | disk (Wh) | network (Wh) | screen (Wh)        | total (Wh) |
| --------------- | --------- | --------- | --------- | ------------ | ------------------ | ---------- |
| Navigateur      | 0,0017    | 0,000051  | 0,0       | 0,0022       | <mark>0,069</mark> | 0,073      |
| Serveur Web     | 0,0000041 | 0,0000032 | 0,0       | 0,0020       | 0,0                | 0,0020     |
| Base de données | 0,00076   | 0,000066  | 0,0       | 0,00014      | 0,0                | 0,00096    |

**Tab.2**: Consommation énergétique estimée de l'application, lors de la consultation de la liste des praticiens (premier tableau) et du profil d'un praticien (second tableau).

Pour la consultation du profil d'un praticien, la consommation énergétique estimée (cf. Tab.2b) est quasiment minimale : elle s'élève à 76 mWh (34 mg éq. CO2), dont 91% sont dus à l'écran.

Concernant la consultation de la liste des praticiens (cf. Tab.2a), par contre, la consommation s'élève à 190 mWh (84 mg éq. CO2).
L'écran en représente encore 63%, mais le réseau (24%) et le CPU du client (14%) pèsent désormais lourdement : hors écran, la liste consomme 10 fois plus d'énergie qu'un profil.

Pour réduire cette consommation, nous devons maintenant réduire drastiquement la quantité de données renvoyées par la base de données pour la liste des praticiens (par exemple en paginant les résultats ou en ne renvoyant que les champs affichés).

### Stratégie de limitation du nombre d'éléments affichés

Qaund un patient qui cherche un praticien, il ne consulte jamais la liste de tous les praticiens existant. Il consulte un annuaire qui est trié par spécialité et par commune, ou demande conseil à son médecin traitant, qui lui indique quelques noms proches de chez lui.

Cependant, cette stratégie ne peut pas être transposée telle quelle au numérique puisque, sur les applications de prise de rendez-vous, l'utilisateur s'attend à voir des résultats dès son arrivée sur la page, sans avoir à remplir de formulaire au préalable.
Il y a alors plusieurs stratégies peuvent être envisagées pour proposer sur la page de la liste un choix de praticiens pertinent sans charger l'ensemble de la base :

- n'afficher que les praticiens correspondant à une spécialité et / ou à une localisation choisies par l'utilisateur (la liste reste vide ou affiche une invitation choisir des critères),
- n'afficher que les `n` praticiens les plus proches de l'utilisateur, avec la possibilité de charger les suivants à la demande.
- afficher en premier les praticiens qui possèdent le plus de créneaux libres.

Le problème des deux premières solutions est que, dans notre prototype, les utilisateurs n'ont pas de compte, seuls les praticiens en ont un. Cela rend donc impossible la mise en place de ces solutions. La troisième solution est théoriquement possible, mais peut-être un peu trop complexe à mettre en place.

On a donc choisi la stratégie de la pagination classique. Elle n'a pas vraiment de sens dans notre cas, mais on pourra la changer par la suite lors des prochaines itérations.

### Limitation du nombre d'éléments affichés

Par ailleurs, un patient qui ne trouve pas de praticien disponible sur la première page doit pouvoir consulter les suivants.
Par conséquent, l'application affiche les praticiens par pages de `n` éléments, et l'usager peut passer d'une page à l'autre à sa demande.

![Pagination](./docs/screen_pagination.png)
**Fig.1**: Pagination de la liste des praticiens (copie d'écran).

|               | cpu (Wh)                                 | mem (Wh)                        | disk (Wh) | network (Wh)                               | screen (Wh)                            | total (Wh)                  |
| ------------- | ---------------------------------------- | ------------------------------- | --------- | ------------------------------------------ | -------------------------------------- | --------------------------- |
| Navigateur    | <del><mark>0,024</mark></del><br/>0,0039 | <del>0,00011</del><br/>0,000058 | 0,0       | <del><mark>0,023</mark></del><br/>0,0021   | <del>0,12</del><br/><mark>0,076</mark> | <del>0,17</del><br/>0,082   |
| Serveur Web   | 0,0000045                                | 0,0000035                       | 0,0       | 0,0020                                     | 0,0                                    | 0,0020                      |
| Serveur d'API | <del>0,0018</del><br/>0,00095            | <del>0,00012</del><br/>0,000068 | 0,0       | <del><mark>0,021</mark></del><br/>0,000064 | 0,0                                    | <del>0,023</del><br/>0,0011 |

**Tab.3** : Effet sur la consommation énergétique de la pagination lors de la consultation de la liste des praticiens.

L'implémentation de la pagination (`v2.0.1`, cf. Fig.1) a l'effet attendu (cf. Tab.3), la charge du CPU sur le client est divisée par 10. Également la base de données n'envoie plus les créneaux des praticiens à la page d'accueil (qui représentait beaucoup de données) car elle ne les affiches pas.

La consommation électrique de l'ensemble des composants se retrouve ainsi réduite quasiment à celle de l'écran (91% du total), et celle de la liste (85 mWh) rejoint celle du profil d'un praticien (76 mWh).
La baisse de la consommation de l'écran s'explique quant à elle par la réduction de la durée du scénario (de 32 s à 20 s).

Pour résumer, la consultation de la liste des praticiens consommait 2,5 fois plus d'électricité que celle d'un profil (190 mWh contre 76 mWh), du fait du chargement de l'ensemble des praticiens.

Par une technique simple (la pagination des résultats renvoyés par l'API), sa consommation électrique a été réduite de 55%, et de 87% si l'on exclut l'écran.

L'enjeu dans les améliorations à venir de l'application sera de veiller à conserver cette sobriété, tout en rendant la liste plus pertinente pour l'usager.

### Itération 1 : Filtre sur le type de praticiens

Pour cette itération (`v2.1.0`), un menu déroulant permet de choisir le type de praticien (dentiste, médecin généraliste, etc.). Le type choisi est ajouté au sélecteur de la requête `_find` envoyée à CouchDB : le filtre est donc appliqué par la base de données, et la liste reste paginée comme avant (bouton "Afficher plus").

![Pagination](./docs/accueil_iteration1_screenshot.png)
**Fig.1**: Page de la liste des praticiens avec le menu déroulant (copie d'écran).

|               | cpu (Wh)                           | mem (Wh)                         | disk (Wh) | network (Wh)                     | screen (Wh)                | total (Wh)                 |
| ------------- | ---------------------------------- | -------------------------------- | --------- | -------------------------------- | -------------------------- | -------------------------- |
| Navigateur    | <del>0,0039</del><br/>0,0040       | 0,000058                         | 0,0       | 0,0021                           | <del>0,076</del><br/>0,075 | <del>0,082</del><br/>0,081 |
| Serveur Web   | <del>0,0000045</del><br/>0,0000046 | 0,0000035                        | 0,0       | 0,0020                           | 0,0                        | 0,0020                     |
| Serveur d'API | <del>0,00095</del><br/>0,00099     | <del>0,000068</del><br/>0,000070 | 0,0       | <del>0,000064</del><br/>0,000068 | 0,0                        | 0,0011                     |

**Tab.4** : Effet de l'ajout du filtre par type sur la consommation énergétique de la consultation de la liste des praticiens (comparé à la version paginée, cf. Tab.3).

Les mesures (cf. Tab.4) sont quasiment identiques à celles de la version précédente : la consultation de la liste consomme désormais 84,5 mWh (37 mg éq. CO2), contre 85 mWh auparavant, et celle du profil d'un praticien 75,4 mWh (33 mg éq. CO2), contre 76 mWh.

Ce résultat est attendu : le scénario mesuré charge la page d'accueil sans choisir de type. La requête envoyée est donc la même qu'avant, et l'ajout du menu déroulant (quelques éléments en plus dans le DOM, aucune requête supplémentaire puisque la liste des types est écrite dans le code) n'a pas de coût mesurable. L'écran représente toujours environ 92 % de la consommation totale.

L'ajout de cette fonctionnalité ne dégrade donc pas la sobriété obtenue grâce à la pagination. Pour mesurer son gain réel, il faudrait ajouter au scénario le choix d'un type : la base ne renverrait alors que les praticiens correspondants, ce qui devrait permettre à l'usager de trouver plus vite un praticien pertinent, et donc de réduire la durée du scénario et la consommation de l'écran.
