---
title: "Présentation du langage Go - Mardi 2 juin 2015"
date: "2015-05-21"
permalink: "/2015/05/21/presentation-du-langage-go-mardi-2-juin-2015/"
tags: ["posts","Uncategorized","Golang","Horacio Gonzalez","Pierre Zemb","Steven Le Roux"]
author: "admin"
locale: "fr"
layout: "layouts/post"
templateEngineOverride: "11ty.js,md"
description: "Pour notre prochain événement, le mardi 2 juin, le GDG Finistère et le FinistJUG vous proposent une soirée de présentation du langage Go . Ca se passera à la..."
---

<div class="right margin_left"><img src="http://gdgfinistere.org/img/uploads/2015/05/gopher.png" alt="GDG Finistère Gopher" /><</div>

Pour notre prochain événement, le mardi 2 juin, le <a title="GDG Finistère" href="http://gdgfinistere.org/">GDG Finistère</a> et le <a title="FinistJUG" href="http://finistjug.fr/">FinistJUG</a> vous proposent une soirée de présentation du langage <a href="http://golang.org/">Go</a>. Ca se passera à la <a title="La Cantine Brest" href="http://www.lacantine-brest.net/">Cantine Numérique Brestoise</a>, à partir de 18h30.

Pour cette présentation de Go nous comptons sur 3 intervenants qui nous partageront leurs expérience avec le langage :

<h3>Le programme de la soirée</h3>

<h4>1 - Introduction à Go</h4>

La soirée démarrera avec une introduction à Go par <a href="https://twitter.com/@pierrez">Pierre Zemb</a>, qui en plus de nos présenter le langage, va nous raconter comme il s'est lancé sur le sujet, les obstacles qu'il a trouvé, les bons moments et les moins bons... bref, il nous expliquera les bases de Go tout en nous parlant de son utilisation dans la vraie vie du point de vue d'un jeune développeur penché DevOps.

<div class="box">
    <h4>Introduction à Go</h4>

    <p>Vous avez peut-être entendu parler du golang, ce petit langage open-source porté par Google. De nombreux produits récents comme Docker, etcd, ou encore Juju utilise ce langage. Venez le découvrir au travers de ce talk d’introduction ! Au programme, la la philosophie du langage, et du code allant du Hello World au serveur Web.</p>   

    <div class="right margin_left"><img src="http://gdgfinistere.org/img/uploads/2015/05/gopher.png" alt="GDG Finistère Gopher" width="100" /></div>
    <p><i>Ancien alternant au Crédit Mutuel Arkéa, <a href="https://twitter.com/@pierrez">Pierre Zemb</a> est actuellement en quatrième année à l'ISEN Brest, où il s'est spécialisé en Génie Logiciel. Son projet scolaire actuel l'amène à faire du redéploiement d'applications sous conteneurs.  Etudiant le jour, bidouilleur la nuit, il se passionne pour le mouvement DevOps. Il rejoindra notamment OVH pour un stage en Pologne cet été puis pour une alternance sur Brest afin de travailler sur le tout dernier produit de la firme: RunAbove.</i></p>
</div>

<p></p>

<h4>2 - Vous voulez des APIs robustes, rapides et faciles à coder ? Utilisez Go ! </h4>

La suite de la soirée sera à la charge de <a href="https://twitter.com/@LostInBrittany">Horacio Gonzalez</a>, qui nous montrera comment utiliser Go pour construire rapidement des serveurs REST fournissant des APIs robustes et performantes. 

<div class="box">
    <h4>Vous voulez des APIs robustes, rapides et faciles à coder ? Utilisez Go !</h4>

    <p>Vous devez donc coder une nouvelle API, c'est ça ? Et vous vous demandez quelle technologie utiliser. D'un côté vous aimeriez rester en terrain connu, sortir votre bon vieux Spring et on ne parle pas plus, ou peut-être tester des alternatives plus légères, comme <a href="http://sparkjava.com/">Spark Java</a>, toute en restant dans votre JVM. De l'autre, vous avez entendu parler de ce truc de hippie, ce couple infernal de <a href="http://nodejs.org">NodeJS</a>-<a href="http://expressjs.com/">ExpressJS</a>, mais vous avez du mal à vous dire que vous allez utiliser JavaScript côté serveur... Et si je vous donnais une alternative intéressante ?</p>

    <p>Dans ce talk nous allons voir comment on peut utiliser le langage <a href="http://golang.org/">Go</a> pour construire rapidement une API REST robuste et performante, comment on va pouvoir la déployer facilement et comment elle va supporter des montées en charge qui feraient pâlir d'envie la concurrence. Le tout avec un focus sur le code, en base à un vrai exemple d'utilisation.</p>
   
    <div class="right margin_left"><img src="http://gdgfinistere.org/img/uploads/2015/05/gopher.png" alt="GDG Finistère Gopher" width="100" /></div>
    <p><i>Malgré ce que son accent espagnol bien prononcé peut suggérer, <a href="https://twitter.com/@LostInBrittany">Horacio Gonzalez</a> est arrivé en France il y a une quinzaine d'années déjà. Passionné d'informatique, dans laquelle il est tombé depuis tout petit, il a découvert Java en 1997 et depuis il n'a pas arrêté de bosser autour.</i></p>

    <p><i>Après quelques années comme architecte technique au Crédit Mutuel Arkea, Horacio travaille actuellement à <a href="http://cityzendata.com/">Cityzen Data</a>, entreprise spécialisée dans la collecte, stockage et traitement de données des capteurs. Il est aussi leader et cofondateur du <a title="GDG Finistère" href="http://gdgfinistere.org/">GDG Finistère</a> et du <a title="FinistJUG" href="http://finistjug.fr/">FinistJUG</a> (le JUG français le plus proche de la Silicon Valley !).</i></p>
</div>

<p></p>

<h4>3 - De l'outillage Go pour et par des DevOps</h4>

Pour finir la soirée nous aurons le retour d'expérience de <a href="https://twitter.com/@StevenLeRoux">Steven Le Roux</a>, qui nous présentera son utilisation de Go pour créer des outils de 


<div class="box">
    <h4>3 - De l'outillage Go pour et par des DevOps</h4>

    <p>Même si on peut utiliser Go pour faire du développement des APIs web, là où le langage a obtenu ses lettres de noblesse est dans le cadre des outils système, de l’infrastructure. Vous avez sans doute entendu parler de <a href="http://docker.io">Docker</a>, mais savez vous qu'il est écrit en Go ? Le gestionnaire de paquets pour le cloud <a href="https://jujucharms.com/">Juju</a> ? Aussi codé en Go. <a href="https://www.packer.io/">Packer</a>, outil de génération de machines multiplateformes ? Go, bien entendu...</p>

   <p>Dans ce talk nous allons montrer comment un profil plus sysadmin-réseau-devops peut se servir de Go pour créer de l'outillage, en passant en revue des bibliothèques et des fonctionnalités qui rend le langage très séduisant pour ce type d'utilisation, le tout autour d'un vrai exemple d'application.</p>

    <div class="right margin_left"><img src="http://gdgfinistere.org/img/uploads/2015/05/gopher.png" alt="GDG Finistère Gopher" width="100" /></div>
    <p><i><a href="https://twitter.com/@StevenLeRoux">Steven Le Roux</a> est ingénieur d'infrastructures à <a href="http://ovh.com">OVH</a>. Doté d'un background réseau, il travaille notamment sur les problématiques d'infrastructures distribuées et le BigData. Il participe notamment à la conception et à l'implémentation de la solution de détection d'attaques AntiDDoS propre à OVH.</i></p>
</div>

<p></p>

<h3>Informations pratiques</h3>

<div class="right margin_left"><img src="/img/uploads/2013/02/logoCantineBrestFondClair.png" width="150" alt="La Cantine" /></div>
 
<p>La soirée se passera le mardi 2 juin à <a href="http://www.lacantine-brest.net/" target="_blank">La Cantine Brest</a>, dans les locaux de la Faculté des Lettres et Sciences Humaines (20 rue Duquesne, au centre ville de Brest), à partir de 18h30.</p> 

<p>L'entrée est libre et gratuite, comme d'habitude, mais nous vous demandons de vos inscrire à l'avance pour nous aider à gérer l'aspect logistique (et l'apéro, bien entendu). Le tirage au sort de la licence IntelliJ se fera parmi les personnes inscrites, bien entendu.</p>

<h4>Le tirage au sort ?</h4>

<div class="right margin_left"><img src="/img/uploads/2014/04/LogoJetBrains-180px.png" width="180" alt="JetBrains" /></div>

<p>Et oui, vous le savez bien, grâce à notre partenariat avec <a href="http://www.jetbrains.com/">JetBrains</a> nous avons une licence de <a href="http://www.jetbrains.com/idea/">IntelliJ Idea</a> à offrir pendant la soirée. IntelliJ est considéré par beaucoup de développeurs comme le meilleur éditeur Java actuel. Sa version <i>Community</i> est gratuite, et elle permet de voir pourquoi tant de développeurs aiment cet IDE (d'ailleurs, le nouveau éditeur Android, <a href="http://developer.android.com/sdk/installing/studio.html">Android Studio</a> est basé sur cette version <i>Community</i> d'IntelliJ).</p> 

<h4>Inscriptions</h4>

<p>Les inscriptions à l'événement se font via  <a href="http://finistjug-20150602.eventbrite.fr">EventBrite</a> :</p>

<div style="width:100%; text-align:left;" ><iframe  src="//eventbrite.fr/tickets-external?eid=17078565449&ref=etckt" frameborder="0" height="214" width="100%" vspace="0" hspace="0" marginheight="5" marginwidth="5" scrolling="auto" allowtransparency="true"></iframe></div>


<p>Il y a aussi un <a href="https://plus.google.com/u/0/events/c5j29dd79d3bh9vcm8ldqn1ommg">Evénement G+</a> sur lequel pour pouvez vous inscrire, si vous préférez ce système.</p>

<p>Venez nombreux, passez l’information autour de vous. Aidez-nous à que toutes les personnes potentiellement intéressées reçoivent l’information !</p>
