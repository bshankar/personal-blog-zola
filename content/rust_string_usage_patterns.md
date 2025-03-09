+++
date = 2025-03-08T00:00:00Z
description = "Do you find strings in Rust confusing and hard? Then this post will make it easy"
draft = true
title = "Rust strings made easy"

[extra]
keywords = "Programming, Rust"
math = true
math_auto_render = true
series = "Rust"
toc = true
+++

Strings can get a bit overwhelming for beginners. I have learned some usage patterns for strings that make them straightforward.

## Pass string reference

```rust
/// Returns the longest string among a and b
fn longer(a: String, b: String) -> String {
  if a.len() > b.len() {
    a.clone()
  } else {
    b.clone()
  }
}
```
