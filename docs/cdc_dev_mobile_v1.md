

## **ÉCOLE MAROCAINE DES SCIENCES DE L’INGÉNIEUR** 

Casablanca 

### **CYCLE INGÉNIEUR** 

Ingénierie Informatique et Réseaux (IIR) 

**PROJET DE DÉVELOPPEMENT MOBILE BORROWIT** 

Application mobile de prêt et d’emprunt d’objets au sein de l’établissement 

**Réalisé par :** 

Sayadi Mohammed Amine 

Kari Abdoul Bagui Yaya 

Omar Yarane 

Lahoucine Elouahabi 

Oumnia Elbaz 

**Année universitaire : 2026–2027** 

**Spécialité : Ingénierie Informatique et Réseaux** 

# **Table des matières** 

|**1**|**Pré**|**sentation générale du projet**|**3**|
|---|---|---|---|
||1.1|Contexte et présentation . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>3|
||1.2|Objectifs . . . . . . . . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>3|
|**2**|**Pér**|**imètre du projet**|**4**|
||2.1|Public cible et rôles . . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>4|
||2.2|Fonctionnalités principales . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>4|
||2.3|Limites du projet . . . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>5|
|**3**|**Étu**|**de fonctionnelle**|**6**|
||3.1|Authentification et gestion des comptes . . . . . . . . . .|. . . . . . . . . .<br>6|
||3.2|Gestion des objets<br>. . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>6|
||3.3|Recherche et consultation<br>. . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>6|
||3.4|Demandes et suivi des emprunts . . . . . . . . . . . . . .|. . . . . . . . . .<br>6|
||3.5|Administration<br>. . . . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>7|
||3.6|Évaluations et avis . . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>7|
|**4**|**Arc**|**hitecture et conception technique**|**8**|
||4.1|Architecture générale . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>8|
||4.2|Technologies utilisées . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>8|
||4.3|Organisation des données . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>9|
|**5**|**Int**|**erface utilisateur et navigation**|**10**|
|**6**|**Exi**|**gences non fonctionnelles**|**11**|
||6.1|Ergonomie et performance . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>11|
||6.2|Sécurité et confidentialité . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>11|
||6.3|Fiabilité et gestion des erreurs . . . . . . . . . . . . . . .|. . . . . . . . . .<br>11|
|**7**|**Org**|**anisation et planification**|**12**|
||7.1|Planning prévisionnel . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>12|
||7.2|Gestion de projet . . . . . . . . . . . . . . . . . . . . . .|. . . . . . . . . .<br>12|



1 

|**8**|**Tests et validation**|**13**|
|---|---|---|
|**9**|**Livrables attendus**|**14**|
|**10 **|**Conclusion**|**15**|



2 

# **Chapitre 1** 

# **Présentation générale du projet** 

## **1.1 Contexte et présentation** 

Au sein d’un établissement scolaire, les étudiants peuvent avoir besoin temporairement de différents objets : calculatrices, chargeurs, livres, fournitures, équipements ou accessoires utiles à leurs activités. BorrowIt répond à ce besoin en proposant une plateforme mobile qui facilite le partage d’objets entre les membres de la communauté scolaire. 

Développée avec React Native, l’application permet de publier des annonces, rechercher des objets, envoyer des demandes d’emprunt et suivre les prêts. Les objets proposés ne sont pas limités aux fournitures scolaires : tout objet autorisé par le règlement de l’établissement et respectant les règles de sécurité peut être publié. 

## **1.2 Objectifs** 

L’objectif principal est de créer une application mobile intuitive qui encourage l’entraide et simplifie les échanges au sein de l’établissement. Elle devra notamment : 

- Mettre en relation les propriétaires et les personnes souhaitant emprunter un objet. 

- Faciliter la publication, la recherche et la consultation des annonces. 

- Assurer le suivi des demandes et des emprunts. 

- Proposer une gestion des comptes adaptée aux étudiants et aux administrateurs. 

3 

# **Chapitre 2** 

# **Périmètre du projet** 

## **2.1 Public cible et rôles** 

BorrowIt est destinée à la communauté de l’établissement. Elle distingue deux types de comptes : 

**Étudiant :** peut publier et gérer ses annonces, consulter les objets, envoyer des demandes et suivre ses emprunts. Un étudiant peut agir comme prêteur ou emprunteur selon la situation. 

- **Administrateur :** dispose de fonctionnalités de gestion et de modération, notamment la consultation des utilisateurs et des annonces ainsi que le traitement des contenus ou comptes signalés. 

## **2.2 Fonctionnalités principales** 

Le périmètre fonctionnel comprend : 

- Inscription, connexion, déconnexion et gestion du profil. 

   - Consultation, recherche et filtrage des objets disponibles. 

   - Publication, modification et suppression des annonces par leur propriétaire. 

   - Envoi, consultation, acceptation et refus des demandes d’emprunt. 

   - Suivi des objets prêtés et empruntés, confirmation des retours et historique. 

- Gestion des utilisateurs et modération des annonces par l’administrateur. 

- Évaluations et avis après un emprunt, selon le périmètre retenu pour la version livrée. 

4 

## **2.3 Limites du projet** 

Le projet repose sur une architecture client-serveur. L’application mobile communique avec un backend via une API REST. Le backend assure le traitement des opérations et l’accès à la base de données SQLite. Les fonctionnalités effectivement réalisées pourront être priorisées selon le temps disponible, sans remettre en cause la vision globale décrite dans ce document. 

5 

# **Chapitre 3** 

# **Étude fonctionnelle** 

## **3.1 Authentification et gestion des comptes** 

Les utilisateurs pourront créer un compte, se connecter, consulter et modifier leur profil, puis se déconnecter. Les droits d’accès dépendront du rôle associé au compte : étudiant ou administrateur. Les opérations sensibles devront être contrôlées côté backend. 

## **3.2 Gestion des objets** 

Un étudiant pourra publier un objet en indiquant son nom, sa description, sa catégorie, une photo, sa disponibilité et, si nécessaire, des conditions particulières d’emprunt. Il pourra ensuite modifier ou supprimer ses propres annonces. Les objets devront respecter le règlement intérieur et les règles de sécurité de l’établissement. 

## **3.3 Recherche et consultation** 

Les utilisateurs pourront parcourir les annonces et rechercher des objets par nom ou mot-clé. Des filtres, notamment par catégorie et disponibilité, faciliteront la recherche. Une fiche détaillée présentera les informations de l’objet et celles de son propriétaire. 

## **3.4 Demandes et suivi des emprunts** 

Un étudiant intéressé pourra envoyer une demande au propriétaire, qui pourra l’accepter ou la refuser. Chaque utilisateur pourra consulter ses demandes reçues et envoyées, ainsi que les objets qu’il prête ou emprunte. Le retour d’un objet pourra être confirmé afin de clôturer l’emprunt et mettre à jour sa disponibilité. Un historique permettra de retrouver les emprunts terminés. 

6 

## **3.5 Administration** 

L’administrateur pourra consulter les comptes et les annonces afin d’assurer le bon fonctionnement de la plateforme. Selon les besoins retenus, il pourra intervenir sur les comptes ou contenus qui ne respectent pas les règles d’utilisation de l’établissement. 

## **3.6 Évaluations et avis** 

Après la clôture d’un emprunt, les utilisateurs pourront éventuellement attribuer une note et laisser un commentaire afin de partager leur expérience et renforcer la confiance entre membres. 

7 

# **Chapitre 4** 

# **Architecture et conception technique** 

## **4.1 Architecture générale** 

BorrowIt adoptera une architecture client-serveur composée de trois éléments : 

— **Application mobile :** interface développée avec React Native. 

— **Backend :** expose les services de l’application à travers une API REST, applique les règles métier, vérifie les droits d’accès et communique avec la base de données. — **Base de données SQLite :** assure la persistance des utilisateurs, objets, demandes, emprunts et autres informations nécessaires. 

L’application mobile utilisera Axios pour envoyer des requêtes HTTP au backend. La navigation sera gérée avec React Navigation et l’état global pourra être centralisé avec Context API. 

## **4.2 Technologies utilisées** 

|**Technologie**|**Utilisation**|
|---|---|
|React Native|Développement de l’application mobile.|
|JavaScript|Langage de programmation principal.|
|Expo|Environnement de développement mobile.|
|React Navigation|Navigation entre les écrans.|
|Context API|Gestion de l’état global côté mobile.|
|Backend et API REST|Traitement des requêtes et logique métier.|
|SQLite|Stockage persistant des données.|
|Axios|Communication HTTP entre l’application et le ba-<br>ckend.|
|Git et GitHub|Gestion des versions et collaboration.|



8 

## **4.3 Organisation des données** 

Les principales entités manipulées seront : 

- **Utilisateur :** identifiant, nom, e-mail, informations du profil et rôle. 

- **Objet :** identifiant, titre, description, catégorie, image, propriétaire et disponibilité. 

- **Demande :** objet concerné, emprunteur, propriétaire et statut. 

- **Emprunt :** objet, utilisateurs concernés, dates et état. 

- **Évaluation :** utilisateur, emprunt, note et commentaire. 

Ces données seront enregistrées dans SQLite et manipulées par le backend. 

9 

# **Chapitre 5** 

# **Interface utilisateur et navigation** 

L’application comportera notamment les écrans suivants : 

|**Écran**|**Description**|
|---|---|
|Welcome|Présentation de BorrowIt et accès à l’authentifica-<br>tion.|
|Login / Register|Connexion et création de compte.|
|Home / Explore|Consultation, recherche et filtrage des objets.|
|Object Details|Informations détaillées sur un objet.|
|Add / Manage Object|Publication et gestion des annonces personnelles.|
|Requests|Consultation et traitement des demandes reçues et<br>envoyées.|
|My Borrowings / His-<br>tory|Suivi des prêts, emprunts et historique.|
|Profile|Consultation et modification du profil.|
|Admin Dashboard|Gestion des utilisateurs et modération des an-<br>nonces.|



L’interface devra être claire, cohérente et adaptée aux différentes tailles d’écran. Les écrans et les actions accessibles pourront varier selon le rôle connecté. 

10 

# **Chapitre 6** 

# **Exigences non fonctionnelles** 

## **6.1 Ergonomie et performance** 

L’application devra proposer une navigation intuitive et des écrans réactifs. Les échanges avec le backend devront être gérés de manière à préserver une expérience fluide. 

## **6.2 Sécurité et confidentialité** 

Les données personnelles devront être protégées. Le backend devra vérifier l’identité de l’utilisateur et ses autorisations avant toute opération sensible. Les mots de passe ne devront pas être stockés en clair. Les accès administrateur devront être réservés aux comptes disposant de ce rôle. 

## **6.3 Fiabilité et gestion des erreurs** 

L’application devra gérer les champs invalides, les erreurs d’authentification, les objets indisponibles, les refus d’accès ainsi que les erreurs de communication avec le backend ou la base de données. Les données devront rester cohérentes après les opérations de création, modification et suppression. 

11 

# **Chapitre 7** 

# **Organisation et planification** 

Le projet sera réalisé par une équipe de cinq étudiants sur une période prévisionnelle de trois semaines. 

## **7.1 Planning prévisionnel** 

|**Période**|**Activités**|**Résultats attendus**|
|---|---|---|
|Semaine 1|Analyse,<br>conception,<br>ma-<br>quettes et mise en place<br>des environnements mobile<br>et backend.|Cahier des charges, concep-<br>tion et structure initiale.|
|Semaine 2|Développement<br>des<br>fonc-<br>tionnalités principales, API<br>REST et base SQLite.|Parcours principaux opéra-<br>tionnels.|
|Semaine 3|Intégration,<br>tests,<br>correc-<br>tions et préparation de la<br>présentation.|Prototype testé, documen-<br>tation et présentation.|



## **7.2 Gestion de projet** 

Le travail sera suivi de manière collaborative avec Git et GitHub. Des réunions régulières permettront de suivre l’avancement et de traiter les difficultés rencontrées. 

12 

# **Chapitre 8** 

# **Tests et validation** 

Les tests porteront notamment sur les scénarios suivants : 

|**Test**|**Résultat attendu**|
|---|---|
|Inscription et connexion|Un compte valide peut être créé et utilisé<br>pour se connecter.|
|Gestion des rôles|Les fonctionnalités sont accessibles selon le<br>rôle du compte.|
|Gestion des objets|Un étudiant peut publier et gérer ses propres<br>annonces.|
|Recherche|Les objets correspondant aux critères sont af-<br>fichés.|
|Demandes d’emprunt|Une demande peut être envoyée, acceptée ou<br>refusée.|
|Suivi et retour|Le statut d’un emprunt est mis à jour après<br>confirmation du retour.|
|Administration|L’administrateur peut accéder aux fonctions<br>de gestion autorisées.|
|Persistance|Les données restent disponibles après ferme-<br>ture et redémarrage.|
|API et erreurs|Les réponses du backend et les erreurs sont<br>correctement traitées.|



13 

# **Chapitre 9** 

# **Livrables attendus** 

Les livrables du projet comprendront : 

- Le cahier des charges et les documents de conception. 

- Le code source de l’application mobile et du backend. 

- Le dépôt GitHub. 

- Une documentation technique et un guide d’utilisation. 

- Un rapport de tests. 

- Une présentation finale du projet. 

14 

# **Chapitre 10** 

# **Conclusion** 

BorrowIt vise à faciliter le partage d’objets au sein de la communauté scolaire grâce à une application mobile permettant de publier, rechercher, prêter et emprunter des objets. Son architecture composée d’une application React Native, d’un backend exposant une API REST et d’une base SQLite permettra de centraliser les données et de gérer les accès selon les rôles des utilisateurs. 

La réalisation du projet permettra de mettre en pratique les compétences en développement mobile, conception d’API, gestion de base de données et travail collaboratif. 

15 

