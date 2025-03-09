+++
date = 2025-03-09T00:00:00Z
description = "One principle that determines which type pattern is better."
draft = false
title = "Designing effective types in Rust"

[extra]
keywords = "Programming, Rust"
math = false
math_auto_render = true
series = "rust"
toc = true

[taxonomies]
tags = [
    "programming",
    "rust",
]
+++

We use type systems to minimize the subset of valid inputs to an API. That's it. Nothing more. Thoughts are non-linear and messy. So, we make mistakes while turning our thoughts into code which needs to be precise. Using this guiding principle, we can often arrive at the best types for business logic.

## Diving into an example

Let's say we are writing a university management software. We need to store a record of everyone who stays there.

```rust
struct Professor {
  id: u64,
  name: String,
  email: String,
  department: Department,
}

struct Student {
  id: u64,
  name: String,
  email: String,
  courses: Vec<Course>,
}

struct Worker {
  id: u64,  
  name: String,
  job: Job,
}
```

How do we define a data type for a person who can be any of these 3 types? Two ways come to mind.

## Outer struct

```rust
enum PersonType {
  Professor,
  Student,
  Worker,
}

struct Person {
  person_type: PersonType,
  id: i64,
  name: String,
  email: Option<String>,
  courses: Option<Vec<Course>>,
  job: Option<Job>,
}
```
In this approach, we turn all fields that are not common to every type into options and define an enum for person type. `Person` becomes a struct - a **loose type** that can contain invalid states. For example, we can create a Person of type Worker with the `courses` field.

```rust
// Oh no! an invalid person.
Person {
  id: 0,
  person_type: PersonType::Worker,
  name: String,
  courses: Vec::new(),
}
```

## Outer enum

To avoid this issue, we can write the person type using an Enum instead. Using this **strict type**, we have eliminated the invalid states. Yay!

```rust
enum Person {
  P(Professor),
  S(Student),
  W(Worker),
}
```

## Which is better?

Though our enum looks perfect so far, a hidden cost emerges from it - a verbose API. The struct has no nesting and can be directly stored in an SQL database. Using the enum requires pattern matching.

```rust
fn update_name(person: &mut Person, email: &str) -> Result<(), PersonError> {
  match Person {
    Person::P(professor) => {
      professor.email = email.clone();
      Ok(())
    },
    Person::S(student) => {
      student.email = email.clone();
      Ok(())
    },  
    Person::S(worker) => {
      Err(PersonError::new())
    },
  }
}
```
When we compare the above to:

```rust
fn update_name(person: &mut Person, email: &str) {
  // validation of person type is optional
  person.email = Some(email)
}
```
See how terse using the struct can be?

## Conclusion

I prefer the enum when creation of the `Person` type is not controlled and can happen anywhere. E.g. public APIs of a crate, forms, and common parts of a large crate. For use cases like fetching an external API and caching the result in a database, I lean towards the struct.

This principle of balancing strict types with API convenience requires careful thought for each use case.
