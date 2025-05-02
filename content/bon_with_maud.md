+++
date = 2025-04-24T00:00:00Z
description = "This tiny macro for HTML templating"
draft = true
title = "Returning joy to the web with Maast (मस्त) stack"

[extra]
keywords = "Rust, Web Development"
math = false
math_auto_render = false
toc = true

[taxonomies]
tags = [
    "Rust",
    "Web Development"
]
+++

मस्त (maast, hindi) roughly translates to easy going and filled with joy. Introducing the Maast stack: Maud, Axum, Alpine, Sqlx, and Tailwind for making making fast, reliable, and testable websites with little effort.

## Maud for HTML templates

[Maud](https://github.com/lambda-fairy/maud) is a tiny, ergonomic macro for writing HTML in Rust. Unlike other template engines like [Askama](https://github.com/askama-rs/askama) or [Tera](https://github.com/Keats/tera) which are inspired by Jinja (Python), Maud brings a fresh perspective and a cute syntax:

```rust
html! {
    (DOCTYPE)
    html {
        head {
            meta charset="utf-8";
            meta name="viewport" content="width=device-width, initial-scale=1";
        }
        body {
            (navbar::markup(false))
            (content)

            @if with_footer {
                footer {
                    aside {
                        p { "An awesome app" }
                        "Do incredible things like going to the moon, today!"
                    }

                    nav {
                        h6 { "Email us at gmail [dot] com" }
                        a href="/terms" { "Term of use" }
                        a href="/privacy" { "Privacy Policy" }
                    }
                }
            }
        }
    }
}
```

It brings the full power, type-safety and friendly errors of Rust to HTML. My fingers get stressed when I type syntax constructs like `<span></span>`, `{{ variable }}`, and `{% macro name %}`; you never need them in Maud.

## Bon for components

When you break Maud templates, into functions that return `Markup`, there might be a lot of function arguments&mdash;some optional with default values.

With [Bon](https://github.com/elastio/bon), you can generate builders and make Maud templates ergonomic.

```rust
use bon::Builder;

#[derive(Builder)]
fn input_field(
    name: &'a str,
    placeholder: &'a str,
    top_label: &'a str,
    #[builder(default = 8)]
    minlength: u8,
    #[builder(default = 32)]
    maxlength: u8,
    pattern: Option<&'a str>,
    bottom_label: Option<&'a str>,
    input_type: Option<&'a str>,
    value: Option<&'a str>,
    error: Option<&'a str>,

) -> Markup {
    html! {
        fieldset.fieldset {
            label.fieldset-label {
                span.label-text { (props.top_label) }
            }
            input.input.input-bordered.w-full
                name=(props.name)
                placeholder=(props.placeholder)
                type=[props.input_type]
                pattern=[props.pattern]
                minlength=(props.minlength)
                maxlength=(props.maxlength)
                value=[props.value]
                required;

            @if let Some(bottom_label) = props.bottom_label {
                p.fieldset-label { (bottom_label) }
            }

            @if let Some(error) = props.error {
                .label-text {
                    .text-error { (error) }
                }
            }
        }
    }
}
```

## Sprinkle interactivity with Alpinejs

## Tailwind CSS

TailwindCSS is small&mdash;weighing just 40 KB, compressed. So I am not bothered to add the js toolchain and build step&mdash;saving about **300ms** during hot-reload. You can set up tailwindcss language server for editors.

## Snapshot testing

## Hot reloading

I use `tower-livereload` and `cargo watch` for hot-reloading in Axum. My website takes about **2 seconds** to incrementally compile and reflect changes to Maud templates&mdash;not too bad. A really exciting [pull request](https://github.com/lambda-fairy/maud/pull/451) teases **instant** hot-reloading in certain scenarios.

```rust
use tower_livereload::LiveReloadLayer;

#[tokio::main]
async fn main() {
    let listener = tokio::net::TcpListener::bind("127.0.0.1:8080")
        .await
        .expect("to create tcp listener");
    let app = Router::new()
        .route("/", get(hello_handler))
        // Adds a js watcher to the webpage that
        // reloads the page in the browser when server restarts.
        .layer(LiveReloadLayer::new());

    if let Ok(addr) = listener.local_addr() {
        info!("Listening on http://{addr}/");
    };
    axum::serve(listener, app).await.expect("axum to serve");
}

async fn hello_handler() -> impl IntoResponse {
    html! {
        "Hello world!"
    }
}
```

Then, you just need to run `cargo watch -x run` to compile and restart the Axum server on changes.

## Formatting Maud templates

A [neovim plugin](https://github.com/eboody/maud-fmt.nvim) exists for purists. I just format it manually; it is quick and painless.
