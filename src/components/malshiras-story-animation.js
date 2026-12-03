import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function mountStoryAnimation(section, chapters) {
  const header = section.closest(".municipal-home")?.querySelector(".home-story-site-header");
  const slides = [...section.querySelectorAll("[data-story-slide]")];
  const modes = gsap.matchMedia();

  modes.add({
    enabled: "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
    compact: "(max-width: 767px)",
    tallEnoughForCompact: "(min-height: 620px)",
  }, ({ conditions }) => {
    if (!conditions.enabled || (conditions.compact && !conditions.tallEnoughForCompact) || !CSS.supports("overflow", "clip")) return;

    const compact = conditions.compact;
    const crossfade = compact ? 4.5 : 5.5;
    const halfFade = crossfade / 2;
    const headerHeight = () => header?.getBoundingClientRect().height ?? 0;
    const measure = () => section.style.setProperty("--story-header-height", `${headerHeight()}px`);
    measure();
    section.dataset.enhanced = "true";

    const timeline = gsap.timeline({ paused: true, defaults: { ease: "none" } });
    const phase = { progress: 0 };
    timeline.to(phase, { progress: 100, duration: 100 }, 0);

    let active = -1;
    let prepared = -1;

    function update(progress) {
      const next = chapters.findIndex(({ at }) => at > progress + 0.001);
      const chapter = next === -1 ? chapters.length - 1 : Math.max(0, next - 1);
      const upcoming = Math.min(chapter + 1, slides.length - 1);
      while (prepared < upcoming) {
        prepared += 1;
        slides[prepared].dataset.ready = "true";
        for (const photo of slides[prepared].querySelectorAll("img")) photo.loading = "eager";
      }
      if (chapter !== active) {
        active = chapter;
        slides.forEach((slide, index) => { slide.inert = index !== active; });
      }
    }

    slides.forEach((slide, index) => {
      const { at, motion } = chapters[index];
      const start = Math.max(0, at - halfFade);
      const next = chapters[index + 1]?.at;
      const end = Math.min(100, (next ?? 100) + halfFade);
      const photo = slide.querySelector(".story-photo");
      const words = slide.querySelector(".story-words");
      gsap.set(slide, { autoAlpha: index === 0 ? 1 : 0 });
      if (index > 0) {
        timeline.to(slide, { autoAlpha: 1, duration: crossfade, ease: "sine.inOut" }, start);
        timeline.fromTo(words, {
          opacity: 0, y: compact ? 8 : 14,
        }, {
          opacity: 1, y: 0, duration: halfFade + 1.25,
          immediateRender: false, ease: "sine.out",
        }, at - 0.75);
      }
      if (next !== undefined) {
        timeline.fromTo(words, { opacity: 1, y: 0 }, {
          opacity: 0, y: -6, duration: halfFade + 0.5,
          immediateRender: false, ease: "sine.inOut",
        }, next - halfFade);
        timeline.set(slide, { autoAlpha: 0 }, end);
      }
      if (photo && motion) {
        timeline.fromTo(photo, compact ? { scale: motion.from.scale } : motion.from, {
          ...(compact ? { scale: motion.to.scale } : motion.to),
          duration: end - start, immediateRender: false, ease: "sine.inOut",
        }, start);
      }

      const reveal = slide.querySelector(".story-montage");
      if (reveal && !compact) {
        timeline.fromTo(reveal, { clipPath: "inset(100% 0 0 0)" }, {
          clipPath: "inset(0% 0 0 0)", duration: 5.5, immediateRender: false, ease: "sine.inOut",
        }, at);
      }
      const tiles = slide.querySelectorAll(".story-service-links li");
      if (tiles.length) {
        timeline.fromTo(tiles, { opacity: 0, y: 10 }, {
          opacity: 1, y: 0, duration: 3, stagger: 0.3, immediateRender: false, ease: "sine.out",
        }, at + 0.4);
      }
    });

    const sunlight = section.querySelector(".story-sunlight");
    timeline.fromTo(sunlight, { opacity: 0.2 }, { opacity: 0.67, duration: 14 }, 0);
    timeline.eventCallback("onUpdate", () => update(phase.progress));
    update(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      animation: timeline,
      start: () => `top ${headerHeight()}px`,
      end: "bottom bottom",
      scrub: compact ? 0.65 : 0.85,
      invalidateOnRefresh: true,
      onRefreshInit: measure,
    });
    const observer = new ResizeObserver(() => trigger.refresh());
    if (header) observer.observe(header);

    return () => {
      observer.disconnect();
      delete section.dataset.enhanced;
      section.style.removeProperty("--story-header-height");
      slides.forEach((slide) => { slide.inert = false; });
    };
  }, section);

  return () => modes.revert();
}
