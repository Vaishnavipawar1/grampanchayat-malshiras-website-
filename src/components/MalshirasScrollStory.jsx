import { useEffect, useRef } from "react";
import { ArrowDown, Landmark, MapPin } from "lucide-react";
import { chapters, storyCopy, storyServices } from "./malshiras-story-content";

function jumpToSection(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = event.currentTarget.hash;
  const destination = document.getElementById(hash.slice(1));
  if (!destination) return;

  event.preventDefault();
  if (window.location.hash !== hash) window.history.pushState(window.history.state, "", hash);
  destination.focus({ preventScroll: true });
  const headerHeight = document.querySelector(".home-story-site-header")?.offsetHeight ?? 0;
  window.scrollTo({ top: window.scrollY + destination.getBoundingClientRect().top - headerHeight - 16, behavior: "instant" });
}

function StoryPhoto({ photo, lang, copy, priority = false, montage = false }) {
  const languageIndex = lang === "mr" ? 0 : 1;
  const description = photo.alt?.[languageIndex] ?? copy.representative;
  const context = photo.credit?.location[languageIndex] ?? photo.caption?.[languageIndex];
  return (
    <figure className={montage ? "story-montage" : "story-photograph"}>
      {photo.src && (
        <picture>
          {photo.compact && <source media="(max-width: 767px)" srcSet={photo.compact} />}
          <img
            className={montage ? undefined : "story-photo"}
            src={photo.src}
            alt={context ? `${description} · ${context}` : description}
            style={{ objectPosition: photo.position }}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "low"}
            decoding={priority ? undefined : "async"}
            onError={(event) => { event.currentTarget.hidden = true; }}
          />
        </picture>
      )}
    </figure>
  );
}

export function StoryPhotoCredits({ lang }) {
  const index = lang === "mr" ? 0 : 1;
  const copy = storyCopy[lang];
  const photos = chapters.flatMap(({ photo, detail }) => [photo, detail]).filter((photo) => photo?.src);

  return (
    <section id="photo-credits" className="page-module" aria-labelledby="photo-credits-title">
      <h2 id="photo-credits-title">{copy.imageCredit}</h2>
      <ul>
        {photos.map(({ src, alt, credit, caption }) => (
          <li key={src}>
            {alt?.[index] ?? copy.representative}{" · "}
            {credit ? (
              <>
                {credit.location[index]} · <a href={credit.source}>{credit.author}</a> · <a href={credit.license}>{copy.license}</a>
                {" · "}{copy.photoChanges}
              </>
            ) : caption?.[index] ?? copy.representative}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function MalshirasScrollStory({ lang }) {
  const root = useRef(null);
  const copy = storyCopy[lang];

  useEffect(() => {
    const section = root.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let enhancement;
    let requested = false;

    async function enhance() {
      if (preference.matches || requested) return;
      requested = true;
      try {
        const { mountStoryAnimation } = await import("./malshiras-story-animation");
        if (!disposed) enhancement = mountStoryAnimation(section, chapters);
      } catch {
        // The chapter stack remains available when the enhancement cannot load.
      }
    }

    enhance();
    preference.addEventListener("change", enhance);
    return () => {
      disposed = true;
      preference.removeEventListener("change", enhance);
      enhancement?.();
    };
  }, []);

  return (
    <section ref={root} className="malshiras-story" aria-labelledby="home-title">
      <div className="story-stage">
        <div className="story-slides">
          {chapters.map((chapter, index) => {
            const [title, description] = copy.chapters[chapter.id] ?? [];
            const first = index === 0;
            const last = index === chapters.length - 1;
            return (
              <article
                className={`story-slide story-slide-${chapter.id}`}
                key={chapter.id}
                data-story-slide
                style={{ "--story-color": chapter.color }}
                aria-labelledby={first ? "home-title" : `story-title-${chapter.id}`}
              >
                {chapter.photo && <StoryPhoto photo={chapter.photo} lang={lang} copy={copy} priority={first} />}
                {first && <div className="story-sunlight" aria-hidden="true" />}
                <div className="site-container story-scene-inner">
                  <div className="story-words">
                    {first ? (
                      <>
                        <p className="story-eyebrow"><MapPin size={16} aria-hidden="true" />{copy.district}</p>
                        <h1 id="home-title">{copy.title}</h1>
                        <p className="story-description">{copy.intro}</p>
                        <p className="story-scroll-cue"><ArrowDown size={18} aria-hidden="true" />{copy.scroll}</p>
                      </>
                    ) : last ? (
                      <>
                        <span className="story-municipal-mark" aria-hidden="true"><Landmark size={32} /></span>
                        <p className="story-eyebrow">{copy.welcome}</p>
                        <h2 id={`story-title-${chapter.id}`}>{copy.municipality}</h2>
                        <p className="story-tagline">{title}</p>
                        <div className="story-final-actions">
                          <a className="story-about-link" href="#about-town" onClick={jumpToSection}>{copy.about}</a>
                        </div>
                      </>
                    ) : (
                      <>
                        <h2 id={`story-title-${chapter.id}`}>{title}</h2>
                        <p className="story-description">{description}</p>
                      </>
                    )}
                  </div>
                  {chapter.detail?.src && <StoryPhoto photo={chapter.detail} lang={lang} copy={copy} montage />}
                  {chapter.id === "services" && (
                    <ul className="story-service-links">
                      {storyServices.map(({ id, href, Icon }) => (
                        <li key={id}>
                          <a href={href} onClick={href.startsWith("#") ? jumpToSection : undefined}>
                            <Icon size={21} aria-hidden="true" />{copy.serviceLabels[id]}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
