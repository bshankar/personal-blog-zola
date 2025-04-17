+++
date = 2025-04-16T00:00:00Z
description = "A beautiful algorithm to count number partitions"
draft = true
title = "A weird trick to count ways of distributing coins"

[extra]
keywords = "Algorithms Rust"
math = true
math_auto_render = true
toc = true

[taxonomies]
tags = [
    "Algorithms",
    "Rust",
]
+++

Here's a slightly modified version of a [memorable problem](https://projecteuler.net/problem=78) on [Project Euler](https://projecteuler.net). 

> There are 7 ways to separate 5 coins into piles as shown below. What about 100 coins?

``` 5 coins
OOOOO
OOOO   O
OOO   OO
OOO   O   O
OO   OO   O
OO   O   O   O
O   O   O   O   O 
```

## Solution

This problem is called number partitioning and the corresponding function $p(k)$ counts the number of partitions. So, $p(5) = 7$. The key insight is that we can build $p(n)$ if we have the answer for smaller values of $n$. Once we derive this recurrence, it becomes easy.

Let $p(n, k)$ be the number of partitions of $n$ coins but allowing only a maximum of $k$ coins in each pile and $k \leq n$. For example, $p(4, 2)$ is:

```p(4 2)
OO   OO
OO   O   O 
O    O   O   O
```


To summarize:

- If $k = 1$, there's only one way &mdash; put 1 coin in each of the $n$ piles. Our base case is:

$$p(n, 1) = p(1, k) = 1$$

- The possible arrangements for $n, k$ can be grouped into two categories:
    1. Those that allow only smaller piles with a maximum $k-1$ coins.
    2. And the rest contain at least one pile with $k$ coins. If we remove this common pile, we are left with all possible ways to arrange $n-k$ coins with a maximum of $k$ coins in each pile.

$$p(n, k) = p(n, k-1) + p(n-k, k)$$

## A concrete example

Let's see how this grouping looks like for $p(5, 3)$. The first group $p(n, k - 1)$ contains piles of size $k - 1 = 2$ or less.

``` p(5 2)
OO   OO   O
OO   O   O   O
O   O   O   O   O 
````

The 2nd group contains a pile of size 3. If we remove it, we are left with $p(2, 2)$ arrangements.

``` p(2 2)
000   OO
000   O   O
```

Adding these two, we get $p(5, 3) = 5$. To be extra sure, let's calculate $p(5, 3)$ from scratch.

{% katex(block=true) %}
\begin{aligned}
p(5, 3) &= p(5, 2) + p(2, 2) \\
        &= p(5, 1) + p(3, 2) + p(2, 2) \\
        &= p(5, 1) + p(3, 1) + p(1, 2) + p(2, 2) \\
        &= p(5, 1) + p(3, 1) + p(1, 2) + p(2, 1) + p(0, 2) \\
        &= 1 + 1 + 1 + 1 + p(0, 2) \\
        &= 4 + p(0, 2)
\end{aligned}
{% end %}

## What if $n \leq 0$?

Looks like we skipped a base case. To assign a meaningful value to $p(0, 2)$, we need to remember what it is &mdash; the group of arrangements with a pile of size 2. In this case, there are no coins left after taking out a pile of 2 coins and there's just one arrangement like that. Therefore,

$$p(0, k) = 1$$

## Writing the code (finally)

```rust
fn partitions(n: isize) -> isize {
    fn partitions_helper(n: isize, k: isize) -> isize {
        if n < 0 {
            0
        } else if n == 0 || n == 1 || k == 1 {
            1
        } else {
            partitions_helper(n, k - 1) + partitions_helper(n - k, k)
        }
    }
    partitions_helper(n, n)
}

fn main() {
    println!("{}", partitions(100));
}
```
After about a second, we are getting with the answer.

``` p(100)
190569292
```

## Speeding it up

There's a lot of duplication in this computation. For instance,

{% katex(block=true) %}
\begin{aligned}
p(5, 5) &= p(5, 4) + p(0, 5) \\
        &= p(5, 3) + p(1, 4) + 1 \\
        &= p(5, 2) + p(2, 3) + \dots
\end{aligned}
{% end %}

If we continue expanding the first 2 terms, we will encounter $p(2, 2)$ at least twice. So it makes sense to cache and reuse it's answer with crates like [cached](https://jonhue.github.io/soco/doc/cached/index.html). It now runs in just `80ms`.

```rust
    // Just add this proc macro to above code. That's it!
    #[cached]
    fn partitions_helper(n: isize, k: isize) -> isize {
    ...
```

## Bottom-up approach
