(() => {
  const { home, papers } = document.currentScript.dataset;
  for (const paper of papers.trim().split(/\s+/)) {
    const [citation, slug] = paper.split(":");
    const links = document.querySelector(`#${citation} .links`);
    if (!links) continue;
    const link = document.createElement("a");
    link.href = `${home}#show-${slug}`;
    link.className = "btn btn-sm z-depth-0 demo-link";
    link.textContent = "Demo";
    links.prepend(link, " ");
  }

  const spotlight = document.querySelector(".spotlight");
  if (!spotlight) return;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  let playing;

  function pause() {
    clearTimeout(timer);
    if (!playing) return;
    playing.classList.remove("playing");
    playing.textContent = "Play";
    playing = null;
  }

  for (const scene of spotlight.querySelectorAll(".scene")) {
    const button = scene.querySelector(".play-scene");
    const steps = Array.from(scene.querySelectorAll("input"));
    const transition = scene.querySelector(".camera-turn, .cup-slide");

    function animateStep() {
      scene.classList.toggle("transitioning", Boolean(transition) && steps[2].checked && !reducedMotion.matches);
    }

    transition?.addEventListener("animationend", (event) => {
      if (!event.pseudoElement) scene.classList.remove("transitioning");
    });
    scene.addEventListener("change", animateStep);
    button.hidden = false;
    button.addEventListener("click", () => {
      if (playing) return pause();
      playing = button;
      button.classList.add("playing");
      button.textContent = "Pause";
      let index = steps.findIndex((step) => step.checked);
      if (index === steps.length - 1) index = 0;
      function advance() {
        steps[index].checked = true;
        animateStep();
        index += 1;
        if (index === steps.length) return pause();
        timer = setTimeout(advance, 3500);
      }
      advance();
    });
  }

  spotlight.addEventListener("change", (event) => {
    pause();
    if (event.target.matches(".work-choice")) {
      spotlight.querySelector(".transitioning")?.classList.remove("transitioning");
      if (location.hash.startsWith("#show-")) history.replaceState(null, "", "#" + event.target.getAttribute("aria-controls"));
    }
  });

  function openDemo() {
    const panel = document.getElementById(location.hash.slice(1));
    if (!panel?.matches(".work-panel")) return;
    pause();
    spotlight.querySelector(".transitioning")?.classList.remove("transitioning");
    document.getElementById(panel.id.replace("show-", "pick-")).checked = true;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "start" });
  }

  window.addEventListener("hashchange", openDemo);
  document.addEventListener("visibilitychange", pause);
  openDemo();
})();
