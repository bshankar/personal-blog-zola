+++
date = 2025-03-03T00:00:00Z
description = "A moment of gratitude for all teachers who made me who I am today"
draft = false
title = "Buddhabrot fractal in Rust"
updated = 2025-03-05T15:00:00Z

[extra]
keywords = "Programming, Rust"
math = true
math_auto_render = true
series = "Rust"
toc = true

[taxonomies]
tags = [
    "Programming",
    "Rust",
]
+++

Buddhabrot is a fractal that looks like [Gautama Buddha](https://en.wikipedia.org/wiki/Gautama_Buddha) that seems to emerge accidentally from a very simple mathematical equation. This equation when colored, produces infinite Buddhas. In this post, I will teach you how to draw it from scratch. Familiarity with just high school math is enough to understand it.

## Iteration
Let's first play the game of repeatedly applying a math operation. To do this, we need a seed (starting number) and a operation. Here's a very simple example:

We start with 0 and apply `+1` operation to it. `+1` repeatedly to get the next numbers. If we keep doing this repeatedly, we will get all the (infinite) whole numbers. This is akin to saying we are not getting closer and closer to a value.

```
(+1) 0 = 1
(+1) 1 = 2
(+1) 2 = 3

or

(+1) (+1) (+1) 0 = 3
...  
```
Let's study the behavior of another operator that approaches a value: `sqr`. It computes the square of a number i.e. multiplies a number with itself. E.g. `sqr(2) = 2 x 2 = 4`. Using a seed of `0.5` we can begin iteration.

```
sqr 0.5 = 0.25
sqr 0.25 = 0.0625
...
    
```

As we apply `sqr` to any number less than 1, it gets smaller and smaller and approaches zero.

## Complex Numbers (crash course)
{% katex(block=false) %} \sqrt{} {% end %} (`sqrt`) operator is the inverse of `sqr`. It asks which number when multiplied with itself will produce the result. For example: {% katex(block=false) %} \sqrt{4} = \pm 2 {% end %}. It's just saying 2 or -2 multiplied to itself will give 4.

But what about {% katex(block=false) %} \sqrt{-4} {% end %}? That seems impossible as we've seen both negative and positive numbers give positive squares. We can say they don't exist or just declare a new number `i`: an imaginary number.

{% katex(block=true) %} i = \sqrt{-1} {% end %}
Then we can prove that {% katex(block=false) %} \sqrt{-4} = \pm 2i {% end %}.

Adding an imaginary number to an ordinary number will produce a complex number. E.g. `2 + 3i`. `2` is called the real part and `3i` is the imaginary part. We can visualize a complex number as a point on a 2D plane. The real part will be the x coordinate and the imaginary part will be the y coordinate.

## Mandlebrot set

Let's try iterating complex numbers with an operator. If `z` and `c` are complex numbers.

{% katex(block=true) %} z_n = z_{n-1}^2 + c {% end %}

i.e take the previous `z` and square it and add `c`.

## And finally.. Buddhabrot
