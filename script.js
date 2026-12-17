(() => {
  const menu = document.querySelector(".menu");
  const header = document.querySelector(".nav-wrap");
  const links = Array.from(document.querySelectorAll("#main-nav a"));
  const sections = Array.from(document.querySelectorAll("main > section[id]"));

  function setMenu(open) {
    header.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menu.hidden = false;
  menu.addEventListener("click", () => {
    const opening = !header.classList.contains("open");
    setMenu(opening);
    if (opening) links[0].focus({ preventScroll: true });
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", (event) => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia("(min-width: 801px)").addEventListener("change", () => setMenu(false));

  let lastSection;
  function updateNavigation() {
    const marker = window.innerHeight * 0.32;
    const current = sections.filter((section) => section.getBoundingClientRect().top < marker).pop();
    if (current === lastSection) return;
    lastSection = current;
    for (const link of links) {
      if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();

  const tabs = Array.from(document.querySelectorAll(".switcher [role=tab]"));
  function showTab(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showTab(tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      switch (event.key) {
        case "ArrowRight":
          next = (index + 1) % tabs.length;
          break;
        case "ArrowLeft":
          next = (index + tabs.length - 1) % tabs.length;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = tabs.length - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      showTab(tabs[next]);
      tabs[next].focus();
    });
  });

  const viewer = document.querySelector("#viewer");
  const pan = viewer.querySelector(".pan");
  const title = document.querySelector("#viewer-name");
  const fit = document.querySelector("#fit");
  const image = new Image();
  const imageFrame = pan.querySelector("span");
  imageFrame.append(image);
  const kitPages = Array.from(document.querySelectorAll(".kit-pages a"));
  const pageControls = viewer.querySelector("#page-controls");
  const pageButtons = Array.from(pageControls.querySelectorAll("button"));
  const readMode = viewer.querySelector("#read-mode");
  const kitText = viewer.querySelector(".kit-text");
  const articles = kitText.querySelectorAll("article");
  let currentLink;
  const pictures = {
    dash: [
      "Retail dashboard and store photos · Sample data",
      "Sales trends at six example stores and a mobile photo submission screen.",
    ],
    mobile: [
      "Store photo submission · Sample data",
      "The associate selects a store, chooses a category and uploads four photos.",
    ],
    marketing: [
      "Campaign workspace · Sample data",
      "Post editor, campaign results, and a promotional calendar.",
    ],
    game: ["Any Given Pick", "Desktop sign-in page and instructions for a weekly football pick’em game."],
    map: ["VoltMap · iOS simulator", "Nearby EV chargers ranked on a map."],
  };

  function zoom(enabled) {
    viewer.classList.toggle("zoomed", enabled);
    fit.setAttribute("aria-pressed", String(enabled));
    const fitLabel = pageControls.hidden ? "Fit to screen" : "Fit page";
    fit.textContent = enabled ? fitLabel : "Zoom in";
    pan.scrollLeft = pan.scrollTop = 0;
  }

  function showPicture(link, asText = false) {
    currentLink = link;
    const type = link.dataset.zoom;
    viewer.dataset.picture = type;
    pageControls.hidden = readMode.hidden = type !== "kit";
    if (type === "kit") {
      const page = kitPages.indexOf(link);
      title.textContent = link.querySelector("strong").textContent;
      image.alt = link.querySelector("img").alt;
      pageButtons.forEach((button, index) => {
        button.setAttribute("aria-pressed", String(index === page));
        articles[index].hidden = index !== page;
      });
    } else {
      [title.textContent, image.alt] = pictures[type];
    }
    kitText.hidden = !asText;
    imageFrame.hidden = fit.hidden = asText;
    readMode.textContent = asText ? "Page view" : "Text view";
    pan.setAttribute("aria-label", asText ? "Media kit text" : "Image area, scroll to pan when zoomed");
    if (!asText) image.src = link.href;
    zoom(false);
  }

  // Keep the original image link for browser shortcuts and older browsers.
  if (typeof viewer.showModal === "function") {
    for (const link of document.querySelectorAll("a[data-zoom]")) {
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        showPicture(link);
        viewer.showModal();
      });
    }
    pageButtons.forEach((button, index) => {
      button.addEventListener("click", () => showPicture(kitPages[index], !kitText.hidden));
    });
    viewer.addEventListener("keydown", (event) => {
      // Leave arrow keys available for scrolling a magnified page.
      if (pageControls.hidden || viewer.classList.contains("zoomed")) return;
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const page = (kitPages.indexOf(currentLink) + step + kitPages.length) % kitPages.length;
      showPicture(kitPages[page], !kitText.hidden);
      pageButtons[page].focus();
    });
    readMode.addEventListener("click", () => showPicture(currentLink, kitText.hidden));
    kitText.addEventListener("click", (event) => {
      if (event.target.closest('a[href^="#"]')) viewer.close();
    });
    image.addEventListener("error", () => {
      if (viewer.open && !pageControls.hidden && kitText.hidden) showPicture(currentLink, true);
    });
    fit.addEventListener("click", () => zoom(!viewer.classList.contains("zoomed")));
    viewer.querySelector("#close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", (event) => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", () => image.removeAttribute("src"));
  }

  const copy = document.querySelector("#copy");
  const label = copy.querySelector("span");
  const email = document.querySelector(".email");
  let reset;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      label.textContent = "Email address copied";
    } catch {
      // If clipboard access is restricted, leave the address selected for manual copying.
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(email);
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Email selected. Use Copy to save it.";
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      label.textContent = "Copy email address";
    }, 3500);
  });
})();
