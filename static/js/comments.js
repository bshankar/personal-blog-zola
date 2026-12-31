const commentsBtn = document.getElementById("commentLoader")
const container = document.getElementById("commentContainer")
const html = document.querySelector("html")
const theme = html.getAttribute("class") == "switch" ? "light": "transparent_dark"

commentsBtn.addEventListener("click", () => {
  const giscus = document.createElement("script")
  giscus.setAttribute("src", "https://giscus.app/client.js")
  giscus.setAttribute("data-repo", "bshankar/personal-blog-zola")
  giscus.setAttribute("data-repo-id", "R_kgDOOD_DaQ")
  giscus.setAttribute("data-category", "Announcements")
  giscus.setAttribute("data-category-id", "DIC_kwDOOD_Dac4DO2MD")
  giscus.setAttribute("data-mapping", "pathname")
  giscus.setAttribute("data-strict", 0)
  giscus.setAttribute("data-reactions-enabled", 1)
  giscus.setAttribute("data-emit-metadata", 1)
  giscus.setAttribute("data-input-position", "top")
  giscus.setAttribute("data-theme", theme)
  giscus.setAttribute("data-lang", "en")
  giscus.setAttribute("crossorigin", "anonymous")
  giscus.setAttribute("async", true)

  container.innerHTML = ''
  container.appendChild(giscus)
})

const toggle_theme_button = document.getElementById("mode")

// toggle theme button press
toggle_theme_button.addEventListener("click", () => {
	const html = document.querySelector("html")
	const theme = html.getAttribute("class") == "switch" ? "transparent_dark": "light"

    var frame = document.querySelector(".giscus-frame")
    frame.contentWindow.postMessage(
      { giscus: { setConfig: { theme } } },
      "https://giscus.app"
    )
})
