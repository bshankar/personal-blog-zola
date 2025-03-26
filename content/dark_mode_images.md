+++
date = 2025-03-26T12:00:00Z
description = "Tune images to care for those reading your website in low light conditions"
draft = false
title = "CSS tips: Gentle image filters for dark mode"

[extra]
keywords = "Design Ux Css"
math = false
math_auto_render = true
toc = true

[taxonomies]
tags = [
    "Design",
    "Ux",
    "Css"
]
+++

Viewing images in dark mode can hurt your eyes. This is because, while text is optimised for reading in low light reading automatically, images are often neglected. So, a bright image in the middle of prose causes discomfort. I mulled over this issue. Here are some solutions I came up with:

## Illustrations

Diagrams, illustrations, comics, cartoons etc whose colors aren't constrained by reality fall in this category. We can just invert them and reduce some brightness.

```css
@media (prefers-color-scheme: dark) {
  .image-invertible {
    filter: invert(1) brightness(0.67);
  }
}
```

See it in action in my [recursive universes post](@/recursive_universes.md). Try toggling the theme using the button at the top and observe how the diagrams change.

## Photos

Images captured by a camera look terrible when inverted. Reducing the brightness is the only thing we can do.

```css
@media (prefers-color-scheme: dark) {
  .image-non-invertible {
    filter: brightness(0.67);
  }
}
```

I used this method in my [about me](@/pages/about.md) page. With tiny tweaks like this one, we can make huge leaps towards delighting our readers.
