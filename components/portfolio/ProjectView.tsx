import Image from "next/image";
import Link from "next/link";
import PlayableVideo from "./PlayableVideo";
import RadianceCanvas from "./RadianceCanvas";
import GardenCanvas from "./GardenCanvas";
import { getNeighbors, projects, type Figure, type Project } from "./content";

function FigureView({ figure }: { figure: Figure }) {
  const { media, caption } = figure;
  return (
    <figure className={figure.span ? "pf-fig pf-span" : "pf-fig"}>
      {media.type === "video" ? (
        <PlayableVideo
          src={media.src}
          poster={media.poster}
          label={media.alt}
        />
      ) : (
        <a
          href={media.src}
          target="_blank"
          rel="noopener noreferrer"
          title="Open full size"
        >
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width ?? 1600}
            height={media.height ?? 900}
            sizes="(min-width: 901px) 700px, 100vw"
            unoptimized={
              media.src.endsWith(".gif") || media.src.endsWith(".svg")
            }
          />
        </a>
      )}
      <figcaption className="pf-cap">{caption}</figcaption>
    </figure>
  );
}

function GalleryRows({ rows }: { rows: Figure[][] }) {
  return (
    <div className="pf-gallery">
      {rows.map((row, i) => (
        <div key={i} className="pf-gal-row">
          {row.map((fig) => (
            <div
              key={fig.media.src}
              className="pf-gal-item"
              style={
                {
                  "--ratio": (fig.media.width ?? 1) / (fig.media.height ?? 1),
                } as React.CSSProperties
              }
            >
              <FigureView figure={fig} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// The live p5 pieces: Garden, then Radiance.
function Sketches({ project }: { project: Project }) {
  return (
    <>
      {project.garden && (
        <div className="pf-radiance">
          <GardenCanvas />
          <p className="pf-cap">{project.garden.caption}</p>
        </div>
      )}

      {project.radiance && (
        <div className="pf-radiance">
          <RadianceCanvas />
          <p className="pf-cap">{project.radiance.caption}</p>
        </div>
      )}
    </>
  );
}

export default function ProjectView({ project }: { project: Project }) {
  const { index, next } = getNeighbors(project.slug);

  return (
    <article className="pf-article">
      <span className="pf-kind pf-mono">{project.kind}</span>
      <h1 className="pf-title">{project.name}</h1>
      <p className="pf-lede">{project.lede}</p>

      {project.hero && <FigureView figure={project.hero} />}

      {project.gallery && !project.sections && (
        <GalleryRows rows={project.gallery} />
      )}

      {project.sections?.map((sec) => (
        <section key={sec.id} id={sec.id} className="pf-art-sec">
          <h2 className="pf-art-h">{sec.label}</h2>
          {sec.generative && <Sketches project={project} />}
          {sec.rows && project.gallery && (
            <GalleryRows rows={sec.rows.map((i) => project.gallery![i]).filter(Boolean)} />
          )}
        </section>
      ))}

      {project.rows.length > 0 && <div className="pf-detail-rule" />}

      <div className="pf-prose">
        {project.rows
          .filter((r) => r.label !== "Built with")
          .map((row, i) => (
            <div key={i}>
              <p>{row.text}</p>
              {row.figure && (
                <div className="pf-row-fig">
                  <FigureView figure={row.figure} />
                </div>
              )}
            </div>
          ))}
      </div>

      {project.more && (
        <div className="pf-more">
          {project.more.map((fig) => (
            <FigureView key={fig.media.src} figure={fig} />
          ))}
        </div>
      )}

      {project.rows
        .filter((r) => r.label === "Built with")
        .map((row) => (
          <div key="built" className="pf-prose">
            <p className="pf-built">
              <span className="pf-mono">Built with</span> {row.text}
            </p>
          </div>
        ))}

      {!project.sections && <Sketches project={project} />}

      {project.links && (
        <div className="pf-links">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-link"
            >
              {l.label} →
            </a>
          ))}
        </div>
      )}

      <div className="pf-foot">
        <span className="pf-count pf-mono">
          Project {index + 1} of {projects.length}
        </span>
        <Link href={`/portfolio/${next.slug}`} className="pf-next">
          Next: {next.name} →
        </Link>
      </div>
    </article>
  );
}
