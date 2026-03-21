---
title: "La rentrée des devs"
date: "2018-09-10"
permalink: "/2018/09/10/la-rentree-des-devs/"
tags: ["posts","Evénement"]
author: "admin"
locale: "fr"
layout: "layouts/post"
templateEngineOverride: "11ty.js,md"
description: "Pour notre soirée de rentrée, au FinistDevs nous avons le plaisir de vous proposer une session aux sujets éclectiques, du Rust aux Time Series en passant par..."
---

Pour notre soirée de rentrée, au FinistDevs nous avons le plaisir de vous proposer une session aux sujets éclectiques, du Rust aux Time Series en passant par le développement mobile avec Flutter.

Et cette fois, nous avons aussi un nouveau lieu ! Pour cette séance de rentrée, nous nous éloignons de notre QG habituel aux Capucins. Nous serons accueillis par nos amis d'<a href="https://www.acommeassure.com/">AcommeAssure.com</a> au Le Relecq-Kerhuon. Et nous aurons des pizzas, boissons et d'autres friandises pour fêter comme il se doit cette rentrée.

<h3>Le programme de la soirée</h3>

Alors, qu'est-ce que nous avons donc à vous proposer ? Ben, en plus des pizzas et des gateaux, nous vous proposons trois talks :


<h4>Autour des requêtes des TSDB</h4>

Pour notre premier talk de la soirée, <a href="https://twitter.com/AurrelH95">Aurélien Hébert</a>, développeur chez <a href="https://ovh.com">OVH</a> nous fera un talk autour des différentes syntaxes des bases de données time-series:

<div class="box">

  <h4>Autour des requêtes des TSDB</h4>

  Cela fait maintenant des années que des systèmes de stockage de métriques comme OpenTSDB ou Graphite existent. Au cours des dernières années des nouveaux acteurs révolutionnent le stockage des séries temporelles avec les bases open-sources InfluxDB, Prometheus ou encore Warp10. Chaque base a ces forces et faiblesses concernant notamment la scalabilité du système de stockage. Toutefois, elles ont toutes un système de requêtes différents. Certaines proposent des concepts simples quand d’autres semblent plus difficiles d’accès. Savoir comment accéder et analyser ces données est essentiel dans un projet de monitoring : et si on faisait un tour des méthodes existantes ?

  Installez vous confortablement, notre tour peut commencer ! Comment fonctionne la récupération des données avec OpenTSDB ? Quelles sont les requêtes possibles ? Qu’apportent aujourd’hui InfluxDB/Prometheus au monitoring IT ? Comment lire PromQl/InfluxQl et quels sont les surprises de ces langages ? Pourquoi Graphite est-il encore à la mode ? Autant de questions auxquels nous proposerons nos réponses. L’objectif est de mieux comprendre les différences, les limites mais aussi les points-communs existant entre les différents outils à partir du cas d’utilisation du monitoring IT.

  <hr>

  <div class="right margin_left"><img src="/img/uploads/2018/09/aurelien.jpg" class="avatar" alt="Aurélien Hébert"></div>


  <i>Je suis développeur et travaille depuis avril pour OVH metrics, après une experience chez Cityzen data de plus de deux ans et demi. Cityzen data est l’entreprise qui developpe la plateforme de séries temporelles open source Warp 10.</i>

  <i>L’équipe métrics d’OVH developpe depuis plus de deux ans maintenant, la platforme globale de stockage de l’ensemble du monitoring d’OVH (27 data-centers, des centaines de milliers de serveurs et tous les services asssociés). Nous devons ansi centraliser en interne l’ensemble de requetes faites à partir des différents protocols existants (OpenTSDB, Graphite, PromQL et WarpScript). Nous ferons un retour d’expérience centré sur certains de nos cas d’utilisation et des possibilités de chaque protocole</i>

</div>



<h4>C'est quoi Flutter ? Et surtout, pourquoi je devrais m'y intéresser ?</h4>

Pour notre deuxième talk, <a href="https://twitter.com/lostinbrittany">Horacio Gonzalez</a>, évangéliste technique chez  <a href="https://ovh.com">OVH</a> nous fera une introduction à <a href="https://flutter.io/">Flutter</a>.

<div class="box">

  <h4>C'est quoi Flutter ? Et surtout, pourquoi je devrais m'y intéresser ?</h4>

  Flutter est un SDK open-source pour créer des application iOS et Android performantes et adaptées à l’OS. ‘Un peu comme React Native ou Xamarin ?’ vous pourriez vous demander ? Oui, un peu… mais avec une intégration avec les widgets natifs et des niveaux de performance qui vont au delà de ce que Xamarin ou React Native peuvent proposer, le tout avec très peu de lignes de code.

  C'est quoi ce Flutter duquel tout le monde du développement mobile parle depuis quelques mois ? Une énième mode qui sera oublié d'ici l'année prochaine ou une vraie révolution dans le développement mobile. Et surtout, ça vaut la peine que j'y investisse du temps ?

  Dans ce talk je vais vous présenter Flutter, le SDK open-source de Google pour créer des application iOS et Android performantes et adaptées à l’OS, avec une intégration avec les widgets natifs et des niveaux de performance qui vont au delà de ce que Xamarin ou React Native peuvent proposer, le tout avec très peu de lignes de code

  O.K., cela était le pitch commercial... mais dans le talk je vais aller beaucoup plus loin. Je vais vous montrer les caractéristiques qui font de Flutter une des plateformes de développement les plus agréables et productives que j'ai jamais rencontré. Je vais vous montrer comment on peu utiliser Flutter pour créer des beaux IHM en quelques lignes, sans tuyauterie ni code inutile. Et je vais vous montrer aussi les points faibles de Flutter, ce qu'il faut améliorer et ce que la communauté Flutter fait pour s'y attaquer.

  <hr>

  <div class="right margin_left"><img src="/img/uploads/2018/09/photo_horacio_-_detouree_-_2015-04-15.jpg" class="avatar"></div>

  <i>Malgré ce que son accent espagnol bien prononcé peut suggérer, Horacio est arrivé en France il y a une quinzaine d'années déjà. Passionné d'informatique, dans laquelle il est tombé depuis tout petit, il a découvert Java en 1997 et depuis il n'a pas arrêté de bosser autour.</i> 

  <i>Après quelques années comme tech leader de la partie frontend de @warp10io chez Cityzen Data, Horacio a rejoint OVH en janvier 2018 en tant que Developer Advocate. Il est aussi leader et cofondateur du FinistDevs et du GDG Finistère, le GDG francophone le plus proche de la Silicon Valley.</i>

  <i>Passionné par le développement web et tout ce qui gravite autour des composants web, Horacio est Google Developer Expert (GDE) en Web Technologies et Flutter.</i>

</div>


<h4>Rust : ce que j'ai appris</h4>

Pour le dernier talk, <a href="https://twitter.com/FlorentinDUBOIS">Florentin Dubois</a>, SRE chez<a href="https://ovh.com">OVH</a> nous fera un retour d'expérience de l'utilisation de Rust pour des vrais projets...

<div class="box">

  <h4>Rust : ce que j'ai appris</h4>

  Depuis quelques mois j'ai voulu faire évoluer de l'outillage Rust chez OVH Metrics, et contribuer à l'écosystème Rust. J'ai donc appris Rust à la dure, en codant, et aujourd'hui je veux vous faire mon retour d'expérience et vous montrer certaines astuces.

  Dans ce talk nous irons des bases de Rust à l'écosystème Rust pour construire une application.

  <hr>

  <div class="right margin_left"><img src="/img/uploads/2018/09/florentin.jpg" class="avatar"></div>

  <i>Florentin Dubois est ingénieur logiciel / SRE Metrics chez OVH. Il travail dans l'équipe Metrics Data Platform pour développer des applications distribuées et opérer / améliorer des infrastructures à grande échelle. Il est aussi à ses heures perdu conférencier à The Corner (https://twitter.com/thecornerfr), BrestJS (https://twitter.com/BrestJS) et au FinistDevs (https://twitter.com/FinistDevs) à propos de sujets comme les Web Components, les Progressive Web Applications et l'éco-système Rust.</i>

</div>

<h3>Informations pratiques</h3>

La soirée se passera donc chez <a href="https://www.acommeassure.com/">AcommeAssure.com</a> au Le Relecq-Kerhuon. Et nous aurons des pizzas, boissons et d'autres friandises pour fêter comme il se doit cette rentrée. 

<div class="center">
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2648.853421628794!2d-4.41168304833814!3d48.40175797914357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4816bbc01d017831%3A0x6fdbf2d7ec24dc9d!2sAcommeAssure.com!5e0!3m2!1sen!2sfr!4v1536597886941" width="600" height="450" frameborder="0" style="border:0" allowfullscreen></iframe>
</div>

Les inscriptions, ça se passe sur <a href="https://www.meetup.com/FinistDevs/events/254557813">Meetup</a>, comme d'habitude!

