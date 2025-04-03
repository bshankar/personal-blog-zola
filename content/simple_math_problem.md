+++
date = 2025-03-13T00:00:00Z
description = "The answer to this problem is so surprising that it has lingered in my mind for decades. Try to solve it before looking at the answer. How would you explain the solution intuitively?"
draft = false
title = "Easy math puzzle with an unbelievable answer"

[extra]
keywords = "Math, Paradox"
math = true
math_auto_render = true
toc = true
comments_link = "https://fe.disroot.org/notice/As01gQv3BlmUYAe2gi"

[taxonomies]
tags = [
    "Math",
    "Paradox"
]
+++

The answer to this puzzle is so surprising that it has lingered in my mind for decades. Try to solve it before looking at the answer. How would you explain the solution intuitively?

> In a class of 500 students, 99% are right-handed. How many right-handers should leave the class to make it 98%?

## Solution

The class has 99% right-handers. So, the number of right-handed students {% katex(block=false) %}(S_r){% end %} is:

{% katex(block=true) %}
S_r = 500 \times \frac{99}{100} = 495
{% end %}

The remaining 5 are left-handed.
{% katex(block=true) %}
S_l = 5
{% end %}

Say {% katex(block=false) %}x{% end %} right-handed students left the class. Then the number of right-handed students left is:

{% katex(block=true) %}S_r - x{% end %}

The total number of students left is:

{% katex(block=true) %}S_r + S_l - x{% end %}

We know that the ratio of these two is 98%.
{% katex(block=true) %}
\frac{S_r - x}{S_l + S_r - x} = \frac{98}{100} \\
{% end %}

When we substitute the values of {% katex(block=false) %}S_l{% end %} and {% katex(block=false) %}S_r{% end %}, we get:

{% katex(block=true) %}
\begin{aligned}
\frac{495 - x}{5 + 495 - x} &= \frac{98}{100} \\
\frac{495 - x}{500 - x} &= \frac{49}{50} \\
\end{aligned}
{% end %}

Cross multiplying,

{% katex(block=true) %}
\begin{aligned}
495 \times 50 - 50x &= 500 \times 49 - 49x \\
x &= 50 (495 - 490) \\
x &= 250
\end{aligned}
{% end %}

Let the answer sink in a bit. You have to **remove half of the class** to move the percentage of right-handers by just **one percent** - i.e. from 99% to 98%. How would you make sense of it?

## Intuitive explanation

What if I asked you this question instead?

> Let's say you have a glass of sugar water. You leave the glass outside and let some water evaporate until its sweetness doubles. How much sugar water will be remaining in the glass?

It is quite intuitive that exactly **half** of sugar solution will be left. This is the exact same puzzle as above. Just like the sugar, the concentration of left-handed students doubled from 1% to 2%.

This problem came to be known as the famous [Potato paradox](https://en.wikipedia.org/wiki/Potato_paradox). The "paradox" comes from the way this problem is poised - by focusing on water instead of the sugar. In math and in life, language and mulling over the wrong things can obscure the truth. When we rephrase, things becomes simple and transparent.
