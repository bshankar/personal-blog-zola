+++
date = 2025-03-18T00:00:00Z
description = "How to implement a simple brute force Sudoku solver."
draft = true
title = "Sudoku solver in 100 lines of Rust"

[extra]
keywords = "Coding, Rust, Algorithms"
math = false
math_auto_render = true
toc = true

[taxonomies]
tags = [
    "Coding",
    "Rust",
    "Algorithms",
]
+++

After conquering basic algorithms, a Sudoku solver feels like a rite of passage to be a good coder. So, let's write a program that can solve any Sudoku puzzle in less than a second. We will start from scratch.

## Algorithm

To solve any problem, we should begin by designing an algorithm. Let's see -

1. Check if the Sudoku puzzle is valid.
2. Find an empty cell and guess a number.
3. Continue with (1) until either:

    a. No empty cells are left - we found a solution!

    b. We cannot proceed - We made wrong guesses. Then, we should step back and try and continue (1) with a different guess.

This backtracking algorithm will enumerate all solutions. If you are familiar with graphs, you will notice it is identical to **depth first search**.

## Encoding puzzles

{{ img(src="/images/sudoku.svg" alt="Example Sudoku puzzle" class="invertible-image") }}

We can traverse this puzzle row by row and store this puzzle in one array of numbers. Empty cells are represented by 0. Then the above puzzle becomes:

`000000005000075060715000002074031006100706003600520970300000859020980000400000000`

## Validating a Sudoku

With this representation in mind, we can begin writing a checker for all Sudoku constraints - all rows, columns and 3x3 boxes should contain 1 to 9 exactly once. Let's call each one of them units. A unit can be one particular row or a column or a box.

```rust
fn is_valid_unit(unit: [u8; 9]) -> bool {
    let mut seen = [false; 10];

    for n in unit {
        if n != 0 && seen[n as usize] {
            return false;
        }
        seen[n as usize] = true;
    }

    true
}
```

The function `is_valid_unit` checks if the numbers 1-9 occur only once. To check if a Sudoku is valid, we just need to extract all units and validate them.

## Solving

## Optimization
