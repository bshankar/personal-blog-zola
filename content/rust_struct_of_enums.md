+++
date = 2025-03-09T00:00:00Z
description = "One principle that determines which type pattern is better."
draft = false
title = "Designing effective types in Rust"
updated = 2025-03-10T00:00:00Z

[extra]
keywords = "Coding, Rust"
math = false
math_auto_render = true
series = "Rust"
toc = true
comments_link = "https://fe.disroot.org/notice/AruA0RxOkqlZtEPtJI"

[taxonomies]
tags = [
    "Coding",
    "Rust",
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

How do we define a data type for a person who can be any of these 3 types? Three ways come to mind.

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
  Professor(Professor),
  Student(Student),
  Worker(Worker),
}
```

## Which is better?

Though our outer enum looks perfect, a hidden cost emerges from it - a verbose API. The outer struct has no nesting and can be directly stored in an SQL database. Using the enum requires pattern matching.

```rust
// Constructing a person
let person = Person::Professor(Professor {
  id: 0,
  email: "joe@example.gov",
  department: Department::Sciences(ScienceSubject {
    id: 0,
    name: "Computer Science",
    labs: Vec<Lab>,
    ...
  })
});

// accessing a field in person enum like email
let email = match person {
    Person::Student(Student { email, .. }) | Person::Professor(Professor { email, .. }) => {
        Some(email)
    }
    Person::Worker(worker) => None,
};
```

When we compare the above to:

```rust
// Constructing a person
let person = Person {
  id: 0,
  person_type: PersonType::Professor,
  email: Some("joe@example.gov"),
  department: Department {
    id: 0,
    name: "Computer Science",
    labs: Vec<Lab>,
    ...
  })
});

// accessing a field in person enum like email
let email = person.email;
```
See how terse using the struct can be? The mixed approach has all the benefits of outer enum and is less verbose.

## Mixed approach

There is another strict type we can construct for this problem - extract the common fields into a struct and rewrite the data types as follows:

```rust
struct StudentPart {
  email: String,
  courses: Vec<Course>,
}

struct ProfessorPart {
  email: String,
  department: Department,
}

struct WorkerPart {
  job: Job
}

enum PersonType {
  Professor(ProfessorPart),
  Student(StudentPart),
  Worker(WorkerPart),
}

struct Person {
  id: i64,
  name: String,
  person_type: PersonType
}
```

## Updating fields in mixed approach

The mixed approach has gotten a bit non-trivial. So, it is useful to think about the correct approach of implementing methods on it. I use `traits` for shared behaviors like updating a common field like email.

```rust
// Use type implementation for unique fields
impl Person {
  fn update_name(&mut self, name: &str) {
    self.name = name.to_owned();
  }
}

// email is shared by both Professor and Student so we can
// use a trait for common behavior across shared fields
trait EmailUpdate {
  fn update_email(&mut self, email: &str);
}

impl EmailUpdate for StudentPart {
  fn update_email(&mut self, email: &str) {
    self.email = email.to_owned();
  }
}

impl EmailUpdate for ProfessorPart {
  fn update_email(&mut self, email: &str) {
    self.email = email.to_owned();
  }
}

// Add implementations for other fields in StudentPart, ProfessorPart, WorkerPart
// in a similar way.
// ...
```

If there were more attributes like `email` which are shared between `StudentPart` and `ProfessorPart`, I would consider segregating them into a struct and an inner enum too like we did with `Person`.

## Conclusion

I prefer the mixed approach for `Person` type when it constructed and updated in many places without control. E.g. public APIs of a crate, forms, and common parts of a large crate etc. For small localized use like fetching an external API and caching the result in a database, I lean towards the flat struct. Shoutout, and thanks to [Dusty Pomerleau](https://fosstodon.org/@dpom/114137155082009913) for being kind enough to suggest some corrections.

This principle of balancing strict types with API convenience requires careful thought for each use case. 
