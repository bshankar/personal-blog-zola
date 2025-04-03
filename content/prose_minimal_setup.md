+++
date = 2025-03-29T00:15:00Z
description = "Sharing my privacy-friendly and offline toolkit for the fans of prose."
draft = false
title = "A simple setup for distraction free writing"

[extra]
keywords = "Writing, Reading, Blog"
math = false
math_auto_render = false
toc = true
comments_link = "https://fe.disroot.org/notice/AsXjvOfd8HC9mBjx2G"

[taxonomies]
tags = [
    "Writing",
    "Reading",
    "Blog"
]
+++

I am at peace after purging Instagram, WhatsApp, and YouTube. Life is slower and incredibly mindful. I am settling comfortably into books, the [small web](https://ar.al/2020/08/07/what-is-the-small-web/) and crafting [this blog](@/why_blog.md).

## Chosen tools for writing

Worn down by configuration fatigue induced by abusing Emacs, Vim, and window managers for years, I am in search for simple tools that get things done. They have to be:

1. Zero config - should have sane defaults and batteries included.
2. Offline and privacy friendly - should not transmit my prose to privacy nightmares like Grammarly or OpenAI.
3. Lightweight, fast - should run on tiny devices and give real-time feedback. LanguageTool (Java) and Electron based bloatware are out.

### Writing is fun in Helix

Seduced by its minimalism, speed, and modal editing approach, I switched to the post-modern text editor - [Helix](https://helix-editor.com). Here are the other packages I utilize for writing:

1. Harper - a tiny grammar and spell checker
2. Prettier - formats text and code snippets
3. Zola - for generating websites and taking notes.

To integrate these tools into helix, and enable text wrapping for prose, append the following into `~/.config/helix/languages.toml`.

```toml
# Check grammar with harper
[language-server.harper-ls]
command = "harper-ls"
args = ["--stdio"]

[[language]]
name = "markdown"
language-servers = [
  { name = "harper-ls" }
]

# Enable soft wrapping of text
soft-wrap.enable = true
text-width = 80
soft-wrap.wrap-at-text-width = true

# Format markdown and code snippets with prettier
formatter = { command = 'prettierd', args = [
  "--parser",
  "markdown",
  "--prose-wrap",
  "never",
] }
auto-format = true
```

## Zola for note taking

You may have noticed that some posts like ["why start another blog?"](@/why_blog.md) link back to this page. That's because Zola can automatically show backlinks - making it a powerful knowledge management system like Obsidian. We just have to tweak its `config.toml`.

```toml
bottom_footnotes = true # adds footnote backreference
```

Use the [internal linking ](https://www.getzola.org/documentation/content/linking/) format (that begins with `@`). Then, we can use this snippet in the [footer template](https://www.getzola.org/documentation/getting-started/overview/) to display all backlinks. 

```html
{% if page.backlinks %}
<div class="backlinks">
<h4>Links to this page</h4>
<div>
{% for bl in page.backlinks %}
  <div>
    <a href={{ bl.permalink }}>{{ bl.title }}</a>
  </div>
{% endfor %}
</div>
</div>
{% endif %}
```

## Bonus: clean reading without ads or spam

I don't use my email to subscribe to newsletters. Now, I am all into [RSS feeds](https://en.wikipedia.org/wiki/RSS) and I don't take websites without it seriously. There is plenty of quality content and feeds to discover on [Feedle](https://feedle.world/) and in the [Fediverse](https://thefedi.wiki/). My favorite rss readers are:

- [Capyreader](https://github.com/jocmp/capyreader) (Android)
- [Rssguard](https://github.com/martinrotter/rssguard) (Linux, Windows, MacOS)
- [Feedbro](https://nodetics.com/feedbro/) (Addon for Firefox, Chrome, and edge.)

In this way, you can write freely and avoid [brain damaging](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10756502) ads and social media.
