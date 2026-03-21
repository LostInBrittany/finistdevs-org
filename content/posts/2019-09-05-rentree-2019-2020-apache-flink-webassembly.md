---
title: "Rentrée 2019/2020: Apache Flink & WebAssembly"
date: "2019-09-05"
permalink: "/2019/09/05/rentree-2019-2020-apache-flink-webassembly/"
tags: ["posts","Evénement","Apache Flink","David Morin","Horacio Gonzalez","OVH","WebAssembly","Yann Pauly"]
author: "admin"
locale: "fr"
layout: "layouts/post"
templateEngineOverride: "11ty.js,md"
description: "Pour notre soirée de rentrée, le 19 septembre 2019, nous avons le plaisir de vous proposer une session aux sujets éclectiques: du streaming de données avec A..."
thumbnail: "/img/uploads/2019/09/card.jpg"
---

<!-- wp:paragraph -->
<p>Pour notre soirée de rentrée, le 19 septembre 2019, nous avons le plaisir de vous proposer une session aux sujets éclectiques: du streaming de données avec Apache Flink aux bases de WebAssembly pour des développeurs web.</p>
<!-- /wp:paragraph -->

<!-- wp:image {"id":1604} -->
<figure class="wp-block-image"><img src="/img/uploads/2019/09/card-1024x576.jpg" alt="" class="wp-image-1604"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>Et cette fois, nous avons aussi un nouveau lieu ! Pour cette séance de rentrée, nous nous éloignons de notre QG habituel au CESI de Brest. Nous serons accueillis par nos amis d’<a href="https://www.acommeassure.com/">AcommeAssure.com</a>&nbsp;au Le Relecq-Kerhuon. Et nous aurons des pizzas, boissons et d’autres friandises pour fêter comme il se doit cette rentrée.</p>
<!-- /wp:paragraph -->

<!-- wp:shortcode -->
[google_map_easy id="1"]
<!-- /wp:shortcode -->

<!-- wp:paragraph -->
<p>Ça se passera donc le jeudi 19 septembre à partir de 18h30 chez <a href="https://www.acommeassure.com/">AcommeAssure.com</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2>Streaming de données en production avec Apache Flink</h2>
<!-- /wp:heading -->

<!-- wp:image {"id":1605} -->
<figure class="wp-block-image"><img src="/img/uploads/2019/09/card-david-et-yann2-1024x524.jpg" alt="" class="wp-image-1605"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>OVH, 20 ans d’existence, est aujourd’hui le 1er cloud provider européen. Pour suivre et piloter son business, OVH a mis en place un datalake interne. L’idée étant de centraliser l’ensemble des données issues de plusieurs milliers de tables localisées dans ses différents datacentres pour ensuite générer les KPIs utiles au business.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Le point essentiel est que ces données doivent être mises à jour continuellement. Pour cela nous nous sommes aidés de Apache Flink, solution de streaming devenue incontournable.&nbsp;</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Lors de ce meetup, nous vous présenterons le pipeline actuellement en production et les différentes itérations. Depuis la collecte des données via les “binary logs” au niveau des bases de données, jusqu'à l’écriture en continu dans Apache Hive sur un cluster Hadoop Kerberisé basé sur Openstack.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Nous aborderons la conversion de schéma et le cycle de vie des messages au sein du pipeline grâce notamment aux fonctionnalités de Flink (Watermarks, State, Window aggregation, …).</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3} -->
<h3>Speakers</h3>
<!-- /wp:heading -->

<!-- wp:heading {"level":4} -->
<h4><a href="https://twitter.com/davAtBzh/ ">David Morin</a></h4>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>David est devops Big Data dans l'équipe Data Convergence chez OVH. Il travaille sur la mise en oeuvre d'architectures pour les produits OVH autour de la donnée (ingestion, analyse, stockage, traitement). Il a découvert le Big Data avec Hadoop il y a 7 ans et il est tombé sous le charme de son écosystème dynamique. Depuis lors, il a mis en oeuvre différents types de systèmes traitant de la donnée avec de nombreux challenges techniques qui en découlent.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":4} -->
<h4><a href="https://twitter.com/impolitepanda/">Yann Pauly</a></h4>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Yann est Senior Software Engineer au sein de l'équipe Data Convergence chez OVH. Il travaille sur la conception et le développement de produits autour de l'ingestion de données, de data lakes et des plateformes d'analytics. Spécialisé sur la partie backend, il est passionné par la conception d’API, la modularité et la performance, passion qu’il partage avec ses étudiants en tant que professeur à l’Université de Brest</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2>WebAssembly pour des développeurs web</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Vous avez, sans doute, entendu parler de WebAssembly, vous avez peut-être vu des talks, lu des posts, discuté à la machine à café... mais avez-vous déjà essayé ?</p>
<!-- /wp:paragraph -->

<!-- wp:image {"id":1606} -->
<figure class="wp-block-image"><img src="/img/uploads/2019/09/card-horacio-1-1024x576.jpg" alt="" class="wp-image-1606"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>Supporté par&nbsp;<a href="https://caniuse.com/#feat=wasm">tous les navigateurs actuels</a>, et avec de&nbsp;<a href="https://www.techrepublic.com/article/web-programming-languages-how-webassembly-will-change-the-way-you-build-web-apps/">plus en plus</a>&nbsp;de&nbsp;<em><a href="https://www.techrepublic.com/article/replacing-javascript-with-webassembly-how-ebay-made-a-web-app-50x-faster-by-switching-programming-languages/">success</a>&nbsp;<a href="https://devblogs.microsoft.com/aspnet/blazor-now-in-official-preview/?WT.mc_id=infoq-article-jeliknes">stories</a></em>&nbsp;, il semble que WebAssembly va changer le paysage du développement web. Cela ne veut pas dire que JavaScript va devenir obsolète, loin de là, mais que tout un éventail de possibilités s'ouvre à nous en tant que devs web. Et maintenant c'est le bon moment pour s'y plonger !</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Dans ce <em>talk</em>, nous allons plonger dans les concepts de base de WebAssembly: à quoi ça sert vraiment et comment on peut l'utiliser. Ensuite on va développer ensembles quelques exemples en utilisant différents langages (du TypeScript au bon vieux C), et regarder ensembles comment et pourquoi WebAssembly peut nous aider dans nos applications.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3} -->
<h3>Speaker</h3>
<!-- /wp:heading -->

<!-- wp:heading {"level":4} -->
<h4><a href="https://twitter.com/lostinbrittany/">Horacio Gonzalez</a></h4>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Malgré ce que son accent espagnol bien prononcé peut suggérer, Horacio est arrivé en France il y a plus d'une quinzaine d'années. Passionné d'informatique, dans laquelle il est tombé depuis tout petit, il a découvert le développement web en 1997 et depuis il n'a pas arrêté de bosser autour.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Après quelques années comme tech leader de la partie frontend de&nbsp;<a href="https://twitter.com/warp10io/">@warp10io</a>&nbsp;chez&nbsp;<a href="https://twitter.com/cityendata/">Cityzen Data</a>, Horacio a rejoint&nbsp;<a href="https://conference-hall.io/speaker/%5D(https://twitter.com/ovh/">OVH</a>&nbsp;en janvier 2018 en tant que Developer Advocate. Il est cofondateur du&nbsp;<a href="https://twitter.com/finistdevs/">FinistDevs</a>, le JUG/GDG français le plus proche de la Silicon Valley.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Passionné par le développement web et tout ce qui gravite autour des composants web, Horacio est&nbsp;<a href="https://developers.google.com/experts/people/horacio-gonzalez">Google Developer Expert (GDE)</a>&nbsp;en Web Technologies et Flutter.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Vous pouvez voir mes dernières talks sur&nbsp;<a href="https://noti.st/lostinbrittany">mon profil Notist</a></p>
<!-- /wp:paragraph -->
