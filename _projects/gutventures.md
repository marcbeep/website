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

I could have built something sensible. Instead, I built a game where you steer a poo through someone's intestines.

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
It's simple, yet incredibly difficult to get good at.

I gave myself three rules:

* You can play it with one thumb.
* It opens straight from a TikTok or Instagram link. No app, no sign-up, just a cookie.
* There's a leaderboard, because people are competitive.

Then I added one twist.
Vegetables keep you going and junk food backs you up.
You learn something about fibre without me having to lecture you.

And if you die on a decent run, you can share the game for a second life (my attempt at going viral).

<br>
<figure>
  <img src="assets/projects/gutventures/second-life.png" alt="A Continue? screen offering to copy the link and keep going">
  <figcaption>Share it to keep going</figcaption>
</figure>
<br>

## What it had to do

* **Feel instant.** 60 frames a second, and no waiting when you tap play.
* **Need no sign-up.** You're a random ID in a signed cookie. Clear your cookies and you're a new player.
* **Never trust a score from the phone.** A leaderboard is only fun if the scores are real.

I left out accounts, extra levels and a native app. None of them would make a shared link more fun to open.

## How it works

If the phone just told my server "I got 9,000 points", anybody could send that.
Signing the score doesn't help either, because the signing key would have to ship to the phone too.

So the phone never sends a score. It sends the moves:

```json
{ "ticks": 337, "moves": [[12, -1], [30, 0], [41, 1]] }
```

That says: go left at tick 12, let go at 30, go right at 41.
The server replays them with the same game code and works out the score itself.

<div class="diagram">{% include diagrams/gutventures.svg %}</div>

There are only two tables:

* `runs`: the player, seed, start and finish times, moves, score and a flag if it looks dodgy.
* `players`: the country and chosen name.

It all runs as one server and one Postgres database.

## Same moves, same score

Each run gets a random number, called a seed, and the whole gut is built from it.
Same seed, same moves, same score. But only if Safari and my server agree on every single calculation.

* **Time is counted in ticks, not seconds.** The game moves 60 ticks a second, however fast your screen refreshes.
* **Randomness comes from the seed.** The game uses a tiny generator called mulberry32 instead of `Math.random`, which you can't seed.
* **Only basic maths.** Even `Math.sin` can differ slightly between browsers. A test fails if anybody uses it in the game code.

Replaying is cheap. A full ten-minute run is 33 KB of moves and takes about 5 ms on my laptop.

This has a cost.
If I change any number in the game, even the speed, old runs no longer replay to the same score.
Next time, I'd save a game version with every run.

## Random, but never impossible

A random gut can easily build a gap you can't reach.
So each gap is placed using only half the distance a player could physically move.

One test builds the start of 200 different guts and checks that every gap can be reached.
I couldn't play 200 guts after every change.

## Then the cheaters came

Nobody could fake a score, but they could get a bot to play for them.
Two days in, somebody did exactly that from their browser console.

I rushed out a fix that hid suspicious runs from the leaderboard.
13 minutes later, I took it back.
The first run it caught was most likely a real player with an old tab open.

So I stopped guessing and looked at the data: 140 runs by people and 14 by bots.
The difference was in the thumbs.
People take about a third of a second to switch from left to right.
Bots do it almost instantly.

| Signal | Most by a person | Flagged above |
|---|---|---|
| Holds under 50 ms | 2% | 15% |
| Switching sides with no gap | 12% | 25% |
| Switching sides in 1–3 ticks | 27% | 40% |

An hour and a half after the first attempt, the proper fix was live.

I'd rather miss a bot than accuse a person.
So runs with fewer than 60 switches don't get judged on their thumbs, because two excited thumbs can look a lot like a bot.

Suspicious runs disappear from the leaderboard for everyone except the person who played them.
A cheater doesn't learn what gave them away.
The downside is that a real player caught by mistake doesn't find out either, so I keep the moves and can clear a run by hand.

It's not perfect. 14 bot runs is a tiny sample.
The phone also gets the seed before you tap play, so a cheater can work out a perfect run in advance.
Sending it later would only slow them down, and everybody else would have to wait.

A clever enough bot could still get through.
But at that point, you've put more effort into my poo game than I have.

<br>
<figure>
  <img src="assets/projects/gutventures/leaderboard.png" alt="The Gutventures leaderboard, showing the top 10 out of 343 players across 13 countries">
  <figcaption>The leaderboard, minus the bots</figcaption>
</figure>
<br>

## When things go wrong

* **The same run gets sent twice.** The score only saves if the run is still unfinished, so one wins and the other is refused.
* **Two people want the same name.** The database only allows one, whatever the capitals.
* **The name checker is down.** Names go through simple rules, then the database, then Jev, an AI model from TypeSafe. If Jev doesn't answer, the name isn't saved. I'd rather block a good name than show a bad one.
* **My server is down.** You can still play. Your score just isn't saved.

## What breaks first

The leaderboard.
It gets worked out from scratch every time somebody opens the game, finishes a run or checks the board.
I timed one ranking on my laptop, using made-up runs:

| Runs | Time |
|---|---|
| 10,000 | 9 ms |
| 100,000 | 91 ms |
| 1,000,000 | 1 second |

The fix is to store each player's best score, so I'd rank players instead of every run they've ever played.
But that's a second copy of the truth to keep right, especially when I clear a flagged run.
I had 340 players, so I kept it boring.

## Lessons Learned

**Plan first, then let the AI build.** I wrote down what the game should do, split it into small pieces and had an agent build them one at a time. The tests checked its work.

**Look at the data before you ban anyone.** My first guess caught the wrong person.

**Some things you have to feel.** I tuned the difficulty by hand, on my phone, dying over and over again.

If you want to have a go, it's at [gut.marc.tt](https://gut.marc.tt).
Please don't cheat.
