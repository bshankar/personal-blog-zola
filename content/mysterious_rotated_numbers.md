+++
date = 2025-04-07T21:00:00Z
description = "Solving this seemingly simple coding challenge took me on a rabbit trial"
draft = false
title = "A puzzle led me to a curious world of numbers"

[extra]
keywords = "Math Puzzle Rust"
math = true
math_auto_render = true
toc = true
comments_link = "https://fe.disroot.org/notice/Assl1XSGFkGmD14qae"

[taxonomies]
tags = [
    "Math",
    "Puzzle",
    "Rust",
]
+++

A seemingly simple puzzle took me down a rabbit hole.

> Find a number that grows exactly $\frac{3}{2}$ times when the first digit becomes the last digit.

For example, turning first digit into the last digit looks like this: **1**234 → 234**1**. For brevity, let's call it `rotating` the number.

## Solving with Brute force

The first idea that comes to mind. After all, the computer can check millions of numbers a second; if the solution is small enough, it will work. I began by writing a function to rotate a number.

```rust
use num_bigint::BigInt;

fn rotate_number(n: BigInt) -> BigInt {
    let digit_count: usize = n.to_string().len() - 1;
    let closest_pow = BigInt::from(10).pow(digit_count.try_into().unwrap());
    let first_digit = n.clone() / closest_pow.clone();
    let rest = n % closest_pow;
    rest * 10u32 + first_digit
}
```
Who knows how big a solution might be? So I chose the `bignum` library for arbitrary precision integers. It is a bit awkward to get the first digit and the rest of the number. We can also count the number of digits using logarithms.

And then, let's check all numbers until 100 million.

```rust
fn main() {
    for n in 1..100_000_000 {
        if rotate_number(n) * 2 == 3 * n {
            print(n)
        }
    }
}
```

The code failed to find an answer. After trying even larger limits, I gave up; it's time to try a different approach.

## Some observations

After thinking about this number, I deduced that the answer has these properties:

- The number has to be divisible by 6. We are dividing n by 2 - so it has to be even. Similarly, the rotated number is divisible by 3 because the divisibility test for 3 is sum of digits. So the original number is a multiple of 3 too.

- The number has a prefix with 2 or more unique digits in ascending order. E.g. `35` or `117`. This ensures that the rotated number is larger.

Maybe we can use these properties to speed up our brute force algorithm? But first, it might be prudent to look at numbers that almost work.

## Finding approximate answers

We are looking for a number $n$ which has the property:

{% <katex block={true}> %}
\begin{aligned}
R(n) &= \frac{3}{2}n \\
2R(n) - 3n &= 0
\end{aligned}
{% </katex> %}

To find a number that almost satisfies this condition, we should minimize the result instead of setting it to zero.

$$|2R(n) - 3n| < \epsilon$$

Where $R(n)$ is the rotated number and $\epsilon$ is a small number.

```rust
fn measured_error(n: BigInt) -> BigInt {
    let mut error = 2u32 * rotate_number(n.clone()) - 3u32 * n;

    // calculate absolute value
    if error < BigInt::from(0) {
        error = -error;
    }
    error
}

fn find_approximates(limit: u32, eps: u8) -> Vec<BigInt> {
    let mut result = Vec::new();

    for n in 10..limit {
        let mut abs_error = measured_error(BigInt::from(n));
        if abs_error < BigInt::from(eps) {
            result.push(BigInt::from(n));
        }
    }

    result
}
```
Setting $\epsilon = 50$, we find quite a few approximate answers below 100 million.

```
35
58
235
470
3529
5882
23529
35294
58823
117647
235294
352941
470588
2352941
4705882
11764706
47058823
58823529
```

They are very close. Maybe we can tweak them by adding digits to obtain an exact solution? $$117647 \times \frac{3}{2} = 176470.5 \neq 176471$$

## A greedy search

These numbers share a prefix and seem to converging to a solution. This gave me an idea. We can grow a solution by adding digits one at a time while keeping the error bounded. We might reach an exact solution in a finite steps or stumble upon an infinite sequence; So, we should limit the size of a guess.

 Let's write a function `next_guesses` that grows the current guess by a digit while keeping the error less than $\epsilon$. For example: `next_guesses(11)` might output `[116, 117, 118]`. Then we explore the next guesses of these 3 like a tree.

{{ <img src="/images/cyclic_number_search.svg" class="invertible-image" /> }}

```rust
fn next_guesses(n: BigInt, eps: u8) -> Vec<BigInt> {
    let mut guesses = Vec::new();

    for d in 0..10 {
        let next_guess: BigInt = 10 * n.clone() + d;
        let mut abs_error = measured_error(next_guess.clone());
        if abs_error < BigInt::from(eps) {
            guesses.push(next_guess);
        }
    }
    guesses
}

fn search(seed: BigInt, depth: u16, max_depth: u16, eps: u8) {
    for guess in next_guesses(seed, eps) {
        if measured_error(guess.clone()) == BigInt::from(0) {
            println!("{}", guess);
        } else if depth < max_depth {
            search(guess, depth + 1, max_depth, eps);
        }
    }
}

fn main() {
    search(BigInt::from(0), 0, 100, 50);
}
```

Running this code, we are greeted with some solutions.

```bash
0
1176470588235294
2352941176470588
3529411764705882
4705882352941176
5882352941176470
```

We even found the number `2352941176470588`. When rotated, it produces another answer! I don't remember where I found this puzzle but I really enjoyed it. I looked up these numbers online and found [cyclic](https://en.wikipedia.org/wiki/Cyclic_number) and [transposable](https://en.wikipedia.org/wiki/Transposable_integer) numbers.
