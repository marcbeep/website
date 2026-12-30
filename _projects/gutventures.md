---
layout: projects
permalink: gutventures
categories: projects
title: "Gutventures"
description: "A really addictive game about the gut."
visit: "https://gut.marc.tt"
external_links:
  - label: GitHub
    url: "https://github.com/marcbeep/gutventures"
date: 2026-12-11
emoji: "💩"
tech_stack: ["TypeScript", "React", "Hono", "Postgres"]
---

I wanted to make a game about the gut, so I challenged myself to ship the first version in 4 hours.

I could have built something sensible but instead, I built a game where you steer a poo through someone's intestines.

People started playing it, then people started cheating.

* 340+ players across 13 countries
* 60+ hours played
* 150+ games in 15 minutes at its peak

<br>
<figure>
  <img src="assets/projects/gutventures/gameplay.png" alt="Three phone screens: the start screen, a poo dodging a donut mid-run, and the game over screen">
  <figcaption>Start, steer, die, repeat</figcaption>
</figure>
<br>

## Flappy Bird, but much worse

AI coding tools have gotten really flipping good.
The danger is that you can now build way too much, way too quickly.

So I took inspiration from one of the most addictive games of the 2010s... Flappy Bird.
So simple, yet so incredibly difficult to get good at.

I gave myself three rules:

* You can play it with one thumb.
* It opens straight from a TikTok or Instagram link. No app, no sign-up.
* There's a leaderboard, because people are competitive.

And I added one twist.
Vegetables keep you going and junk food backs you up.
You learn something about fibre without me having to lecture you.

And if you die on a decent run, you can share the game for a second life (my attempt at going viral).

<br>
<figure>
  <img src="assets/projects/gutventures/second-life.png" alt="A Continue? screen offering to copy the link and keep going">
  <figcaption>Share it to keep going</figcaption>
</figure>
<br>

## Never trust the phone

A leaderboard is only fun if the scores are real.
If the phone just told my server "I got 9,000 points", anybody could send that.

So the phone never sends a score. It sends the moves:

```json
{ "ticks": 337, "moves": [[12, -1], [30, 0], [41, 1]] }
```

That says: go left at tick 12, let go at 30, go right at 41.

<div class="diagram">{% include diagrams/gutventures.svg %}</div>

The server runs the same game code as the phone.
It gives each run a random number, called a seed, and the whole gut is built from it.
Same seed, same moves, same score.

The catch is that Safari and my server have to agree on every single calculation.
Even `Math.sin` can differ slightly between the two, so the game only uses basic maths.

It's quick too. A full 10-minute run replays in about 5 milliseconds on my laptop.

I thought that was cheating sorted.

## Then the cheaters came

It was not sorted.

Nobody could fake a score, but they could get a bot to play for them.
Two days in, somebody did exactly that from their browser console.

I rushed out a fix that hid suspicious runs from the leaderboard.
13 minutes later, I took it back.
The first run it caught was most likely a real player with an old tab open.

So I stopped guessing and looked at the data: 140 runs by people and 14 by bots.
The difference was in the thumbs.
People take about a third of a second to switch from left to right.
Bots do it almost instantly.

An hour and a half after the first attempt, the proper fix was live.
Suspicious runs disappear from the leaderboard for everyone except the person who played them.

A clever enough bot could still get through.
But at that point, you've put more effort into my poo game than I have.

<br>
<figure>
  <img src="assets/projects/gutventures/leaderboard.png" alt="The Gutventures leaderboard, showing the top 10 out of 343 players across 13 countries">
  <figcaption>The leaderboard, minus the bots</figcaption>
</figure>
<br>

## Lessons Learned

**Plan first, then let the AI build.** I wrote down what the game should do, split it into small pieces and had an agent build them one at a time.

**Some things you have to feel.** I tuned the difficulty by hand, on my phone, dying over and over again.

**Keep it boring.** It's one server and one database.
The leaderboard gets worked out from scratch every time somebody opens it.
That wouldn't survive a million players, but I had 340.

If you want to have a go, it's at [gut.marc.tt](https://gut.marc.tt).
Please don't cheat.
