// Check the deployed version even when a mobile browser restores an old tab.
// Keep native PDF navigation, including byte ranges, sharing and downloads.
document.querySelectorAll('a[href*="/Weikai_Academic_CV.pdf?v="]').forEach((link) => {
  link.addEventListener("click", async (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        link.hasAttribute("download") || (link.target && link.target !== "_self") || !window.fetch || !window.AbortController) return;
    event.preventDefault();
    if (link.getAttribute("aria-busy") === "true") return;
    link.setAttribute("aria-busy", "true");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const pdf = new URL(link.href);
    let destination = pdf;
    try {
      const check = new URL("cv/version.txt", pdf);
      check.searchParams.set("t", Date.now());
      const response = await fetch(check, { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error("CV version unavailable");
      const version = (await response.text()).trim();
      if (!/^[a-f0-9]{64}$/.test(version)) throw new Error("Invalid CV version");
      destination = new URL(version + "/" + pdf.pathname.split("/").pop(), check);
    } catch {
      // A failed lookup must never prevent the visitor from opening the CV.
      if (navigator.onLine) pdf.searchParams.set("t", Date.now());
    } finally {
      clearTimeout(timeout);
      link.removeAttribute("aria-busy");
    }
    window.location.assign(destination.href);
  });
});

$(document).ready(function () {
  function showResearchPublications() {
    const list = document.querySelector(".research-area h2:target")?.closest(".research-area").querySelector("details.pub-details");
    if (list) list.open = true;
  }
  if (document.querySelector(".research-area")) {
    showResearchPublications();
    window.addEventListener("hashchange", showResearchPublications);
  }

  // add toggle functionality to abstract, award and bibtex buttons
  // (each toggle sits one level below the entry body that holds the hidden blocks)
  $("a.abstract, button.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.award, button.award").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex, button.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
