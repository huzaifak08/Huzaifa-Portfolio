import { getImageUrl } from "../../utils";
import styles from "./ProjectCard.module.css";

// Self-explanatory labels for store / repo / video links
const getLinkLabel = (url) => {
  if (!url) return "";
  const path = url.toLowerCase();
  if (path.includes("apple.com")) return "App Store";
  if (path.includes("play.google.com") || path.includes("google.com"))
    return "Play Store";
  if (path.includes("github.com")) return "GitHub";
  if (path.includes("youtu.be") || path.includes("youtube.com"))
    return "Watch Demo";
  return "Source";
};

// A project lists its buttons in `links` ({ label, url }), or the older
// `demo` / `source` pair, whose labels are worked out from the URL.
const getLinks = ({ links, demo, source }) =>
  links ??
  [demo, source].filter(Boolean).map((url) => ({ label: getLinkLabel(url), url }));

function ProjectCard({ project }) {
  const { title, imageSrc, description, skills, status } = project;
  const comingSoon = status === "coming-soon";
  const links = comingSoon ? [] : getLinks(project);

  return (
    <article className={`glass glass-interactive reveal ${styles.container}`}>
      <div className={styles.media}>
        <img
          src={getImageUrl(imageSrc)}
          alt={`Screenshot of ${title}`}
          className={styles.image}
          loading="lazy"
        />
        {comingSoon && <span className={styles.badge}>Coming soon</span>}
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.skills}>
          {skills.map((skill, id) => (
            <li key={id} className="pill">
              {skill}
            </li>
          ))}
        </ul>
        <div className={styles.links}>
          {comingSoon ? (
            <span className={`btn btn-glass ${styles.soon}`} aria-disabled="true">
              In development
            </span>
          ) : (
            links.map((link, i) => (
              <a
                key={link.url}
                href={link.url}
                className={`btn ${i === 0 ? "btn-primary" : "btn-glass"}`}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
