import { animate, hover, inView, press, scroll, stagger } from "motion";
import { animate as anime, stagger as aStagger, text } from "animejs";
import Lenis from "lenis";

/*
 * Single animation entry point for the whole page.
 *
 * Motion drives scroll, viewport and gesture work; anime.js drives the two
 * things Motion has no primitive for — splitting text into characters and
 * drawing SVG strokes.
 *
 * Components stay markup-only and expose hooks as data-* attributes, so this
 * file is the only place animation logic lives.
 */

const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const one = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);

/**
 * Tabler icons all open with an invisible bounding-box path. It would otherwise
 * be picked up by the stroke-draw and skew the timing of every icon.
 */
const isDrawablePath = (path: SVGPathElement) => path.getAttribute("stroke") !== "none";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + rise, the default entrance for anything marked [data-reveal]. */
function revealUp(el: Element, delay = 0) {
  return animate(
    el,
    { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"] },
    { duration: 0.7, delay, ease }
  );
}

// ---------------------------------------------------------------------------
// Reduced motion: the page is already in its final state (BaseLayout never
// added .js-anim, so nothing is hidden). Do no setup at all.
//
// Every setup function is safe on pages that lack its elements (blog, about,
// post pages): each one looks its hooks up and returns when there are none.
// ---------------------------------------------------------------------------
if (!prefersReducedMotion) {
  setupSmoothScroll();
  setupHero();
  setupSkills();
  setupProjects();
  setupTimeline();
  setupGenericReveals();
  setupSocialIcons();
}

// ---------------------------------------------------------------------------
// Smooth scroll
// ---------------------------------------------------------------------------
function setupSmoothScroll() {
  // Long-form pages (blog posts) opt out so native scrolling and anchors work.
  if (document.body.dataset.smoothScroll === "off") return;
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // `scroll-behavior: smooth` is gone, so anchor clicks route through Lenis.
  for (const link of $<HTMLAnchorElement>('a[href^="#"]:not([href="#"])')) {
    link.addEventListener("click", (event) => {
      const target = one(link.getAttribute("href") ?? "");
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -80 });
    });
  }
}

// ---------------------------------------------------------------------------
// Hero: greeting, split name
// ---------------------------------------------------------------------------
function setupHero() {
  const greeting = one("[data-hero-greeting]");
  const nameEl = one("[data-hero-name]");
  const nameText = one("[data-hero-name-text]");
  const tail = $("[data-hero-tail]");
  const socialRow = one("[data-social-row]");

  if (greeting) revealUp(greeting);

  if (nameEl && nameText) {
    // accessible: true keeps the original text exposed to screen readers, so
    // the name is not announced one character at a time.
    const split = text.split(nameText, { chars: true, accessible: true });

    // The H1 is the LCP element: it is never hidden, so it paints immediately
    // and only the per-character transform animates in.
    anime(split.chars, {
      translateY: { from: "0.45em" },
      rotate: { from: -8 },
      opacity: { from: 0.35 },
      duration: 620,
      delay: aStagger(22, { start: 180 }),
      ease: "outExpo",
    });
  }

  tail.forEach((el, i) => revealUp(el, 0.55 + i * 0.08));
  if (socialRow) revealUp(socialRow, 0.8);

}

// ---------------------------------------------------------------------------
// About: skill pills stagger per category group
// ---------------------------------------------------------------------------
function setupSkills() {
  for (const group of $("[data-skill-group]")) {
    const pills = $("[data-skill-pill]", group);
    if (!pills.length) continue;

    inView(
      group,
      () => {
        animate(
          pills,
          { opacity: [0, 1], transform: ["scale(0.8)", "scale(1)"] },
          { duration: 0.45, delay: stagger(0.035), ease: "backOut" }
        );
      },
      { amount: 0.2 }
    );
  }
}

// ---------------------------------------------------------------------------
// Projects: stagger per category group, hover lift, tags follow the card
// ---------------------------------------------------------------------------
function setupProjects() {
  for (const group of $("[data-project-group]")) {
    const cards = $("[data-project-card]", group);
    if (!cards.length) continue;

    inView(
      group,
      () => {
        // Stagger restarts per group, so a run never exceeds ~6 cards.
        animate(
          cards,
          { opacity: [0, 1], transform: ["translateY(32px)", "translateY(0px)"] },
          { duration: 0.6, delay: stagger(0.09), ease }
        );

        cards.forEach((card, i) => {
          const tags = $("[data-project-tags] > span", card);
          if (!tags.length) return;
          animate(
            tags,
            { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0px)"] },
            { duration: 0.35, delay: stagger(0.03, { startDelay: 0.3 + i * 0.09 }), ease }
          );
        });
      },
      { amount: 0.15 }
    );
  }

  for (const card of $("[data-project-card]")) {
    const surface = card.firstElementChild;
    if (!surface) continue;

    hover(card, () => {
      animate(surface, { transform: "translateY(-6px) scale(1.012)" }, { duration: 0.3, ease });
      return () => animate(surface, { transform: "translateY(0px) scale(1)" }, { duration: 0.3, ease });
    });

    // Taps fire no hover, so touch gets its own press feedback.
    press(card, () => {
      animate(surface, { transform: "scale(0.985)" }, { duration: 0.15, ease });
      return () => animate(surface, { transform: "scale(1)" }, { duration: 0.25, ease });
    });
  }
}

// ---------------------------------------------------------------------------
// Experience timeline: dots pop in, the line draws with scroll
// ---------------------------------------------------------------------------
function setupTimeline() {
  const timeline = one("[data-timeline]");
  if (!timeline) return;

  for (const entry of $("[data-timeline-entry]", timeline)) {
    const dot = one("[data-timeline-dot]", entry);
    inView(
      entry,
      () => {
        animate(
          entry,
          { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
          { duration: 0.6, ease }
        );
        if (dot) {
          animate(
            dot,
            { transform: ["translateX(-50%) scale(0)", "translateX(-50%) scale(1)"] },
            { duration: 0.5, delay: 0.15, ease: "backOut" }
          );
        }
      },
      { amount: 0.2 }
    );
  }

  const line = one<SVGLineElement>("[data-timeline-line]", timeline);
  if (!line) return;

  // animejs/svg is only needed here, so it stays out of the initial bundle
  // until the section is close to the viewport.
  inView(
    timeline,
    () => {
      void import("animejs/svg").then(({ createDrawable }) => {
        const [drawable] = createDrawable(line);
        const draw = anime(drawable, {
          draw: "0 1",
          autoplay: false,
          duration: 1000,
          ease: "linear",
        });
        scroll((progress: number) => {
          draw.progress = progress;
        }, {
          target: timeline,
          offset: ["start end", "end center"],
        });
      });
    },
    { margin: "400px" }
  );
}

// ---------------------------------------------------------------------------
// Everything else marked [data-reveal] that no section above claimed
// ---------------------------------------------------------------------------
function setupGenericReveals() {
  const claimed = new Set<Element>([
    ...$("[data-hero-greeting]"),
    ...$("[data-hero-name]"),
    ...$("[data-hero-tail]"),
    ...$("[data-skill-pill]"),
    ...$("[data-project-card]"),
    ...$("[data-timeline-entry]"),
  ]);

  // Grouped items (education, certifications) share one stagger per container.
  const staggerGroups = new Map<Element, Element[]>();
  for (const item of $("[data-stagger-item][data-reveal]")) {
    if (claimed.has(item)) continue;
    const parent = item.parentElement;
    if (!parent) continue;
    claimed.add(item);
    const bucket = staggerGroups.get(parent);
    if (bucket) bucket.push(item);
    else staggerGroups.set(parent, [item]);
  }

  for (const [parent, items] of staggerGroups) {
    inView(
      parent,
      () => {
        animate(
          items,
          { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
          { duration: 0.6, delay: stagger(0.08), ease }
        );
      },
      { amount: 0.15 }
    );
  }

  for (const el of $("[data-reveal]")) {
    if (claimed.has(el)) continue;
    inView(el, () => void revealUp(el), { amount: 0.2 });
  }
}

// ---------------------------------------------------------------------------
// Social icons: stroke-draw on reach, bounce on hover/press
// ---------------------------------------------------------------------------
function setupSocialIcons() {
  for (const row of $("[data-social-row]")) {
    const paths = $<SVGPathElement>("[data-social-icon] svg path", row).filter(isDrawablePath);
    if (!paths.length) continue;

    inView(
      row,
      () => {
        void import("animejs/svg").then(({ createDrawable }) => {
          anime(createDrawable(paths), {
            draw: ["0 0", "0 1"],
            duration: 700,
            delay: aStagger(60),
            ease: "inOutQuad",
          });
        });
      },
      { amount: 0.5 }
    );
  }

  for (const icon of $("[data-social-icon]")) {
    hover(icon, () => {
      animate(icon, { transform: "translateY(-4px) rotate(-6deg)" }, { duration: 0.25, ease: "backOut" });
      return () => animate(icon, { transform: "translateY(0px) rotate(0deg)" }, { duration: 0.25, ease });
    });

    press(icon, () => {
      animate(icon, { transform: "scale(0.9)" }, { duration: 0.12, ease });
      return () => animate(icon, { transform: "scale(1)" }, { duration: 0.2, ease: "backOut" });
    });
  }
}
