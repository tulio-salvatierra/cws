import { useEffect } from "react";
import CustomButton from "../CustomButton";

/**
 * Unknown paths used to render an empty page that Google could index as a
 * thin "soft 404". This page says so plainly and asks Google not to index it.
 */
export default function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    let robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") ?? null;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, follow");
    document.title = "Page not found | Cicero Web Studio";
    return () => {
      document.title = previousTitle;
      if (previousRobots === null) robots?.remove();
      else robots?.setAttribute("content", previousRobots);
    };
  }, []);

  return (
    <section className="min-h-[70vh] grid place-items-center px-6 py-32 text-center">
      <div className="max-w-xl">
        <h1 className="font-main text-4xl md:text-6xl font-bold text-orange-500 mb-6">
          This page isn’t here anymore
        </h1>
        <p className="font-main text-lg md:text-xl text-zinc-900 mb-10">
          It may have moved. Head back home, or tell me what you were looking for
          and I’ll point you to it.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <CustomButton to="/" label="Go to the homepage" />
          <CustomButton to="/contact" label="Contact me" secondary />
        </div>
      </div>
    </section>
  );
}
