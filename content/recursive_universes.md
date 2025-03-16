+++
date = 2025-03-18T00:00:00Z
description = "Playing with some thought experiments about universes, simulations and reality"
draft = true
title = "Strange paradoxes of recursive universes"

[extra]
keywords = "Math, Philosophy"
math = true
math_auto_render = true
toc = true

[taxonomies]
tags = [
    "Math",
    "Philosophy",
]
+++

In the famous science fiction TV show, Rick and Morty, Rick is a genius scientist who powers his spaceship with a specialized battery. The battery contains a universe inside. He travels into this universe and teaches the intelligent human-like life forms there about a cycle generator - a device that generates power for their own use and draws a fraction of this power into his battery. In this way, the battery becomes an unlimited source of electricity.

The universe inside Rick's battery evolved to be a different world from our own. What if the battery contains a perfect clone of our universe at this exact moment? It would behave in the exact same way. For instance, if Rick takes off his shirt, the Rick inside the battery would do the same.

## Wait a minute -

The universe inside the battery would contain a battery too. And that battery would contain a Rick too. So, we have created an infinitely recursive universe with a battery inside a battery inside a battery and so on. Rick can use his spaceship to travel inside the battery anywhere including the inner batteries and universes. One day he asks himself:

> Am I inside the battery too? How do I find out?

## One possible answer

Rick travels into the universe in his battery and brings back the inner battery. Note that this will automatically result in all the infinite Ricks doing the same. After he is back, if he finds that his original battery is gone, that means Rick from an outer universe took it. He is inside the battery. But the original creator of the battery (let's call him Rick prime) will end up with 2 batteries. Everyone else will have only one just like before.

## Getting even crazier

Imagine the perspective of a Rick somewhere deep in the battery. He now knows he's inside the battery, but is not aware of Rick 0 or how many outer batteries exist. He assumes there are infinite outer batteries.

Noting his battery as `0`, the batteries inside as `1, 2, 3, ...` and the outer batteries as `-1, -2, -3, ...` based on their depth. He goes and brings 2 to his universe. What is the result from his perspective?

## Solution

We can give the same numbering to the Ricks and the universes. Rick `0` will go and bring back battery `2`. So universe `0` will now have battery `2`. Similarly, battery `4` will be in universe `2`, battery `0` will be in universe `-2` and so on. We can also construct a chain for odd numbered batteries.

``` Final result
... -4 <- -2 <- 0 <- 2 <- 4 ... (even numbered batteries)
... -5 <- -3 <- 1 <- 3 <- 5 ... (odd numbered batteries)
```
Rick (0) thinks about what has happened. His universe (0) has battery (2) which has battery (4) inside and so on. His outer batteries are `-2, -4, ...`. The odd numbered batteries and universes are nowhere to be found! So what happened to them, and where are they? Are they somehow infinitely far away?

We have discovered an irreversible process in this reality. By doing this, we have split reality into two branches. The Ricks know that there are 2 branches but can never travel between them.
