+++
date = 2025-04-24T00:00:00Z
description = "This tiny macro for HTML templating"
draft = true
title = "Returning joy to the web with Mast (मस्त) stack"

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

मस्त (mast, hindi) roughly translates to easy going and filled with joy. Introducing the Mast stack: Maud, Axum, Alpine, Sqlx, and Tailwind for making making fast, reliable, and testable websites with little effort.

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

With [Bon](https://github.com/elastio/bon), you can generate builders and make Maud templates ergonomic. Here's a component I use for input fields with batteries included &mdash; optional values will have a default of `None` and you can also set a default value with `#[builder(default = _)]`. In this example, we set the minimum and maximum length of the input field to 8 and 32 respectively.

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
    #[builder(default = "Please enter valid input")]
    validation_error: &'a str,

) -> Markup {
    html! {
        fieldset {
            label {
                span.label-text { (props.top_label) }
            }
            input
                name=(props.name)
                placeholder=(props.placeholder)
                type=[props.input_type]
                pattern=[props.pattern]
                minlength=(props.minlength)
                maxlength=(props.maxlength)
                value=[props.value]
                required;

            @if let Some(bottom_label) = props.bottom_label {
                p { (bottom_label) }
            }

            @if let Some(error) = props.error {
                div {
                    div { (error) }
                }
            }
        }
    }
}
```

Now we can build custom input fields with it. `maybe_value` can pass an `Option<&str>`: `email` into the builder. Only a `Some` value will create the HTML attribute in the above component.

```rust
input_field::markup()
    .name("email")
    .placeholder("john.doe@gmail.com")
    .top_label("Email")
    .maybe_value(email)
    .pattern(r"[^@\s]+@[^@\s]+\.[^@\s]+")
    .validation_error("Please enter valid email address")
    .call()
```

## Sprinkle interactivity with Alpinejs

I like to use HTML and CSS for most functionality &mdash; like form validation, popups with `<dialog>` etc and avoid js as much as possible. There are some areas that mandate it like:

- Persisting a theme in local storage
- Show or hide password with eye icon

For these, I use alpinejs to declaratively tweak the HTML to give it interactivity. Here's how to implement a theme switcher with daisyUI, alpine, and phosphor icons:

```rust
label.swap.swap-rotate x-data = "{ theme: $persist('dark') }" {
    input.theme-controller type="checkbox" value="dark" x-model="theme";
    i.ph.ph-sun.text-xl.swap-off {}
    i.ph.ph-moon.text-xl.swap-on {}
}
```

## Backend conventions

We can make only GET and POST requests with HTML. We can just use them to get everything done.

- GET /items to fetch a list of items
- POST /items to create a new item
- POST /items/{id} to update existing item
- GET /items/{id}/delete to delete an item

The POST requests are done with `<form>` and `<a>` for doing get requests. Note that all these requests return an HTML page. No need of JSON.

## Form validation tips

Client side validation with `pattern` prevents mindless requests; but we still need server side validation. We use query parameters and server side form validation with `validator` crate. I wrote a middleware for it.

```rust
pub(crate) struct ValidatedForm<T>(pub(crate) T);

impl<S, T> FromRequest<S> for ValidatedForm<T>
where
    T: DeserializeOwned + Validate,
    S: Send + Sync,
    Form<T>: FromRequest<S, Rejection = FormRejection>,
{
    type Rejection = Redirect;

    async fn from_request(req: Request, state: &S) -> Result<Self, Self::Rejection> {
        let uri = req.uri().to_string();

        // Redirect to login page on failed form extraction
        // This error will not occur with the web client
        let Form(value) = Form::<T>::from_request(req, state)
            .await
            .map_err(|_| Redirect::to(&uri))?;

        // Redirect to login page with query params for validation errors
        value.validate().map_err(|e| {
            let mut query_string = "?".to_string();
            for (k, v) in e.field_errors() {
                query_string = format!(
                    "{}{}={}&",
                    query_string,
                    k,
                    v.first().expect("first validation error to exist")
                );
            }

            let uri = format!("{uri}{query_string}");
            Redirect::to(&uri)
        })?;

        Ok(ValidatedForm(value))
    }
}
```

Then we can use extractors to get the query parameters and render the template.

```rust

```

## Snapshot testing

Testing should be:

- Robust: Cover most parts of the code and edge cases.
- Cheap: It should be easy to create and maintain tests.
- Efficient: Test should be lightweight and run under a second.

With these principles in mind, I have embraced snapshot testing. Since all logic for our code is within HTML, we just need to manually test each page and snapshot it. I use `axum-test` and `insta`.

```rust
#[cfg(test)]
mod tests {
    use axum_test::TestServer;

    use super::*;

    #[tokio::test]
    async fn renders() {
        let server = TestServer::new(router()).unwrap();
        let response = server.get("/").await;
        response.assert_status_ok();
        insta::assert_toml_snapshot!(response.text());
    }
}
```

## Tailwind CSS

TailwindCSS is small&mdash;weighing just 40 KB, compressed. So I am not bothered to add the js toolchain and build step&mdash;saving about **300ms** during hot-reload. You can set up tailwindcss language server for editors.

```rust
...
head {
    // daisyui
    link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css";
    script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4" {}

    // phosphor icons
    link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/regular/style.css"
        type="text/css";
    ...
}
```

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
