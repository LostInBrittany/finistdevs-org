---
title: "Séance du FinistJUG : Le langage et l'IDE Ceylon, mardi 5 juin 2012"
date: "2012-05-27"
permalink: "/2012/05/27/seance-du-finistjug-le-langage-et-lide-ceylon-mardi-5-juin-2012/"
tags: ["posts","Uncategorized","Ceylon","Java","JVM","Langages alternatives"]
author: "admin"
locale: "fr"
layout: "layouts/post"
templateEngineOverride: "11ty.js,md"
description: "Depuis de nombreuses années, on voit s'élever de nombreuses plaintes sur la syntaxe Java et les limites du langage. Des langages dits \"alternatifs\" ont vu le..."
---

<div class="center vignette bordered"><a href="http://finistjug.fr/wp-admin/media.php?attachment_id=292&action=edit"><img src="/img/gallery/2012-05/affiche-20120605-v1-550x778px.png" alt="Séance du FinistJUG : Le langage et l'IDE Ceylon, mardi 5 juin 2012" /></a></div>

<p>Depuis de nombreuses années, on voit s'élever de nombreuses plaintes sur la syntaxe Java et les limites du langage. Des langages dits "alternatifs" ont vu le jour, et cette tendance est venue s'accélérer avec l'arrivée des langages fonctionnels. Aussi, nous sommes aujourd'hui devant un panel de possibilités pour sortir du carcan de Java "classic" :</p>

<div class="code">
<pre style="white-space:pre-wrap;color:rgb(34,34,34);font-size:13px;font-family:monospace,Courier;padding:1em;border:1px dashed rgb(47,111,171);background-color:rgb(249,249,249);line-height:1.3em">
<strong>public class</strong> <font color="#2040a0">HelloWorld</font> <font color="#4444FF"><strong>{</strong></font>

  <b>public static void</b> <font color="#2040a0">main</font><font color="#4444FF"><strong>(String </strong></font><font color="#2040a0">args</font><font color="#e8132c">[</font><font color="#e8132c">]</font><font color="#4444FF"><strong>)</strong></font> <font color="#4444FF"><strong>{</strong></font>
    <font color="#2040a0">System.out</font>.<font color="#2040a0">println</font><font color="#4444FF"><strong>(</strong></font><font color="#008000">"Hello, world!"</font><font color="#4444FF"><strong>)</strong></font>;
  <font color="#4444FF"><strong>}</strong></font>
<font color="#4444FF"><strong>}</strong></font></pre>
</div>

<p>Groovy ?</p>

<div class="code">
<pre style="white-space:pre-wrap;color:rgb(34,34,34);font-size:13px;font-family:monospace,Courier;padding:1em;border:1px dashed rgb(47,111,171);background-color:rgb(249,249,249);line-height:1.3em">
<font color="#FF0000">[</font><span style="color:rgb(0,128,0);line-height:1.3em">"Hello"</span><span style="line-height:1.3em">,</span><span style="color:rgb(0,128,0);line-height:1.3em"> "world!"</span><font color="#FF0000" style="line-height:1.3em">]</font><span style="line-height:1.3em">.each </span><font color="#4444FF" style="line-height:1.3em"><strong>{</strong></font><span style="line-height:1.3em"> word -</span><font color="#4444FF" style="line-height:1.3em">&gt;</font><span style="line-height:1.3em">  </span><font color="#a52a2a" style="line-height:1.3em"><strong>print</strong></font><span style="line-height:1.3em"> word </span><strong style="color:rgb(68,68,255);line-height:1.3em">}</strong></pre>
</div>

<p>Scala ?</p>

<div class="code">
<pre style="white-space:pre-wrap;color:rgb(34,34,34);font-size:13px;font-family:monospace,Courier;padding:1em;border:1px dashed rgb(47,111,171);background-color:rgb(249,249,249);line-height:1.3em">
<strong>object</strong> <font color="#2040a0">HelloWorld</font> <strong>extends</strong> <font color="#2040a0">Application</font> <font color="#4444FF"><strong>{</strong></font>
   <font color="#2040a0">Console</font>.<font color="#2040a0">println</font><font color="#4444FF"><strong>(</strong></font><font color="#008000">"Hello, world!"</font><font color="#4444FF"><strong>)</strong></font>;
<font color="#4444FF"><strong>}</strong></font></pre>
</div>

<p>Clojure ?</p>

<div class="code">
<pre style="white-space:pre-wrap;color:rgb(34,34,34);font-size:13px;font-family:monospace,Courier;padding:1em;border:1px dashed rgb(47,111,171);background-color:rgb(249,249,249);line-height:1.3em">
<strong style="color:rgb(68,68,255);line-height:1.3em">(</strong>.. <font color="#990000">*</font>out<font color="#990000">*</font>&nbsp;<strong style="color:rgb(68,68,255);line-height:1.3em">(</strong><b style="line-height:1.3em">write</b><span style="line-height:1.3em"> </span><span style="line-height:1.3em;color:rgb(0,128,0)">"Hello, world!"</span><strong style="color:rgb(68,68,255);line-height:1.3em">)</strong><strong style="color:rgb(68,68,255);line-height:1.3em">)</strong></pre>
</div>

<p>Erlang ?</p>

<div class="code">
<pre style="white-space:pre-wrap;color:rgb(34,34,34);font-size:13px;font-family:monospace,Courier;padding:1em;border:1px dashed rgb(47,111,171);background-color:rgb(249,249,249);line-height:1.3em">
hello<strong style="line-height:1.3em;color:rgb(68,68,255)">(</strong><strong style="line-height:1.3em;color:rgb(68,68,255)">)</strong><span style="line-height:1.3em"> <b>-&gt;</b> io<b>:</b>format</span><strong style="line-height:1.3em;color:rgb(68,68,255)">(</strong><span style="color:rgb(0,128,0);line-height:1.3em">"Hello, world!~n"</span><strong style="line-height:1.3em;color:rgb(68,68,255)">)</strong><span style="line-height:1.3em">.</span></pre>
</div>

<p>Pour la dernière session du <a href="http://finistjug.fr">FinistJUG</a> avant la pause estivale, nous vous proposons de venir découvrir <a href="http://ceylon-lang.org/">Ceylon</a>, langage développé par <a href="redhat.com">RedHat</a>, avec pour objectif d'apporter à la JVM un langage simple, expressif, concis et structuré de manière homogène. Conçu par <a href="http://relation.to/Bloggers/Gavin">Gavin King</a>, a qui on doit déjà <a href="http://hibernate.org/">Hibernate</a>, ce langage vient sur un terrain déjà bien occupé, aussi cette session sera l'occasion de voir plus clair dans cet écosystème étonnant des langages alternatifs.</p>

<p>Rendez-vous mardi 5 juin, 18h30 à l'ENIB avec aux commandes <a href="http://ceylon-lang.org/blog/authors/stephane-epardaud/">Stéphane Epardaud</a>, dont vous pouvez déjà suivre l'<a href="http://ceylon-lang.org/blog/2012/04/27/interview-stephane-devoxx-france/">interview</a> lors de DevoxxFrance à propos de ce nouveau langage, histoire de vous mettre en condition.</p>

<p>Et bien sur, si ce n'est pas déjà fait, pensez à poser deux jours et à vous inscrire pour le <a href="http://breizhcamp.org">BreizhCamp</a> !</p> 


