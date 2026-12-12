import { useRef, useState } from "react";
import { projects, type Project } from "./ProjectsData";
import problemDivider from "../../assets/images/problem/divider.svg";
import navigateIcon from "../../assets/images/footer/navigate-icon.svg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Projects.css";
import LazyVideo from "../LazyVideo/LazyVideo";

gsap.registerPlugin(ScrollTrigger);

function formatStep(current: number, total: number) {
  return `${String(current).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
}

type ProjectEntryProps = Project & { step: string };

const STATUS_LABELS: Partial<Record<NonNullable<Project["status"]>, string>> = {
  upcoming: "Upcoming",
  beta: "Public beta",
};

function ProjectStatus({ status }: Pick<Project, "status">) {
  const label = status ? STATUS_LABELS[status] : undefined;
  return label ? <span className="projects-card__status">{label}</span> : null;
}

function ProjectLink({ link, status, linkLabel, secondaryLink }: Pick<Project, "link" | "status" | "linkLabel" | "secondaryLink">) {
  if (status === "upcoming" || !link) return null;
  return (
    <>
      <a href={link} target="_blank" rel="noopener noreferrer" className="projects-card__link">{linkLabel ?? "View project →"}</a>
      {secondaryLink ? (
        <a href={secondaryLink.href} target="_blank" rel="noopener noreferrer" className="projects-card__link">{secondaryLink.label}</a>
      ) : null}
    </>
  );
}

function ProjectMedia({ image, alt, title, status }: { image?: string; alt: string; title: string; status?: Project["status"] }) {
  if (!image) {
    return (
      <div className="projects-card__media projects-card__placeholder" role="img" aria-label={alt}>
        <span>{title}</span>
        <span>{status === "upcoming" ? "In development" : "Image coming soon"}</span>
      </div>
    );
  }
  if (image.endsWith(".mp4")) {
    return (
      <LazyVideo
        src={image}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        className="projects-card__media"
        onEnded={(event) => {
          event.currentTarget.currentTime = 0;
          event.currentTarget.play();
        }}
      />
    );
  }

  return (
    <img
      src={image}
      alt={alt}
      loading="lazy"
      className="projects-card__media"
    />
  );
}

function ProjectEntry({
  title,
  image,
  alt,
  description,
  link,
  linkLabel,
  secondaryLink,
  status,
  step,
}: ProjectEntryProps) {
  return (
    <>
      <div className="projects-card__frame">
        <div className="projects-card__frame-inner">
          <ProjectMedia image={image} alt={alt} title={title} status={status} />
        </div>
      </div>

      <div className="projects-card__content">
        <span className="projects-card__step">{step}</span>
        <h3 className="projects-card__title">{title}</h3>
        <ProjectStatus status={status} />
        <p className="projects-card__description">{description}</p>
        <ProjectLink link={link} status={status} linkLabel={linkLabel} secondaryLink={secondaryLink} />
      </div>
    </>
  );
}

export default function Projects() {
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToSlide = (index: number) => {
    setActiveIndex(index);
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const animateFrames = (selector: string) => {
        const frames = gsap.utils.toArray<HTMLElement>(selector);

        frames.forEach((frame) => {
          const media = frame.querySelector<HTMLElement>(".projects-card__media");
          if (!media) return;

          gsap.set(frame, { yPercent: 18, opacity: 0 });
          gsap.set(media, { scale: 1.3, transformOrigin: "center center" });

          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: frame,
                start: "top 90%",
                once: true,
              },
            })
            .to(frame, {
              yPercent: 0,
              opacity: 1,
              duration: 1.05,
            })
            .to(
              media,
              {
                scale: 1,
                duration: 1.25,
              },
              0,
            );
        });
      };

      mm.add("(min-width: 992px)", () => {
        animateFrames(".projects-section__list .projects-card__frame");
      });

      mm.add("(max-width: 991px)", () => {
        animateFrames(".projects-section__carousel .projects-card__frame");
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="projects" className="projects-section">
      <div className="projects-section__inner">
        <div className="projects-section__header">
          <span className="projects-section__icon" aria-hidden="true">
            <img src={navigateIcon} alt="" />
          </span>
          <p className="projects-section__eyebrow">Selected Projects</p>
        </div>

        <div className="projects-section__list">
          {projects.map((project, index) => (
            <div key={project.title}>
              <article className="projects-card">
                <ProjectEntry
                  {...project}
                  step={formatStep(index + 1, total)}
                />
              </article>
              {index < projects.length - 1 ? (
                <img
                  src={problemDivider}
                  alt=""
                  className="projects-section__divider"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </div>

        <div className="projects-section__carousel">
          <div
            ref={trackRef}
            className="projects-section__carousel-track"
            onScroll={(event) => {
              const track = event.currentTarget;
              const slideWidth = track.firstElementChild?.clientWidth ?? 1;
              const gap = 16;
              const index = Math.round(track.scrollLeft / (slideWidth + gap));
              if (index !== activeIndex && index >= 0 && index < total) {
                setActiveIndex(index);
              }
            }}
          >
            {projects.map((project, index) => (
              <div key={project.title} className="projects-section__carousel-slide">
                <div className="projects-card__content">
                  <span className="projects-card__step">
                    {formatStep(index + 1, total)}
                  </span>
                  <h3 className="projects-card__title">{project.title}</h3>
                  <ProjectStatus status={project.status} />
                  <p className="projects-card__description">
                    {project.description}
                  </p>
                </div>
                <div className="projects-card__frame">
                  <div className="projects-card__frame-inner">
                    <ProjectMedia image={project.image} alt={project.alt} title={project.title} status={project.status} />
                  </div>
                </div>
                <ProjectLink link={project.link} status={project.status} linkLabel={project.linkLabel} secondaryLink={project.secondaryLink} />
              </div>
            ))}
          </div>

          <div className="projects-section__dots" role="tablist" aria-label="Project slides">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                role="tab"
                className={`projects-section__dot${
                  index === activeIndex ? " is-active" : ""
                }`}
                aria-label={`Go to ${project.title}`}
                aria-selected={index === activeIndex}
                onClick={() => scrollToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
