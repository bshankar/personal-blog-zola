+++
date = 2025-04-01T00:00:00Z
description = "I will teach you how to build a (limited) Json parser in Rust."
draft = true
title = "Json parser in 200 lines of Rust"

[extra]
keywords = "Programming, Rust"
math = false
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
