+++
date = 2025-04-07T21:00:00Z
description = "Solving this seemingly simple coding challenge took me on a rabbit trial"
draft = true
title = "A puzzle led me to a curious world of numbers"

[extra]
keywords = "Coding Number theory Math Rust"
math = true
math_auto_render = true
toc = true

[taxonomies]
tags = [
    "Puzzle",
    "Math",
    "Rust",
]
+++

I came across a puzzle that seemed way too easy.

> Find a number that grows exactly $\frac{3}{2}$ times when the first digit becomes the last digit.

Let's first make sure we understand. Here's an example for turning first digit into the last digit: `1234 -> 2341`. We can write a python function to do this.

## Brute force

As a programmer, the first idea that comes to mind is to just brute force it. The computer can check millions of numbers in a second. So if the number is small enough, we should find it very quickly.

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

And then, keep trying until we find a number that satisfies this condition.

```python
fn main() {
    for n in 1..100_000_000 {
        if rotate_number(n) * 2 = 3 * n {
            print(n)
        }
    }
}
```

After running for 85 seconds, it failed to find a number less than 100 million. I tried checking larger and larger numbers but maybe the number is just too large or doesn't exist?

## Some observations

- The number has to be divisible by 6
- The number has a prefix with 2 or more unique digits in ascending order. E.g. `35` or `117`.

## Finding approximate answers

We are looking for a number $n$ which has the property:

{% katex(block=true) %}
\begin{aligned}
R(n) &= \frac{3}{2}n \\
2R(n) - 3n &= 0
\end{aligned}
{% end %}

Where $R(n)$ is the rotated number and $\epsilon$ is a small number.
Perhaps we can take look at numbers which are very close. It might give us an idea. We define the error function that we want to minimize:

$$|2R(n) - 3n| < \epsilon$$


```rust
fn measured_error(n: BigInt) -> BigInt {
    let mut error = 2u32 * rotate_number(n.clone()) - 3u32 * n;

    // return absolute value
    if error < BigInt::from(0) {
        error = -error;
    }
    error
}

fn find_approximates(limit: u32, eps: u8) -> Vec<BigInt> {
    let mut result = Vec::new();

    for n in 10..limit {
        let mut abs_error = measured_error(BigInt::from(n));
        if abs_error < BigInt::from(0) {
            abs_error = -abs_error;
        }

        if abs_error < BigInt::from(eps) {
            result.push(BigInt::from(n));
        }
    }

    result
}
```

```Result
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

We find a value that is very close. Maybe we can add some digits and make it exact? $$117647 \times \frac{3}{2} = 176470.5 \neq 176471$$

## A greedy search

These numbers share a prefix and seem to converging to a couple of solutions. So we can grow the solution from a digit. We will either reach a solution or an infinite sequence. Let's write a function `next_guesses` which add digits and grow the current guess by a digit while keeping the error below `eps`.

For example: `next_guesses(11)` might give `[116, 117, 118]`. We take each of these three numbers and explore their next guesses like a tree.

{{ img(src="/images/cyclic_number_search.svg", class="invertible-image") }}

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

Running this code, we are greeted with some solutions. We even found a number which can be rotated to obtain another answer!

```bash
0
1176470588235294
2352941176470588  # Can be rotated twice!
3529411764705882
4705882352941176
5882352941176470
```

I looked up these numbers and found that they are [cyclic numbers](https://en.wikipedia.org/wiki/Cyclic_number).
