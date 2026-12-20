import type { CSSProperties } from "react";
import type { PortfolioProject } from "../data/portfolio";

type ArtworkStyle = CSSProperties & {
  "--tone-a": string;
  "--tone-b": string;
  "--tone-c": string;
};

interface ArtworkProps {
  project: PortfolioProject;
  className?: string;
  labelArtwork?: boolean;
}

export default function Artwork({
  project,
  className = "",
  labelArtwork = false,
}: ArtworkProps) {
  const style: ArtworkStyle = {
    "--tone-a": project.palette[0],
    "--tone-b": project.palette[1],
    "--tone-c": project.palette[2],
  };

  return (
    <div
      className={`artwork artwork--${project.composition} artwork--${project.scale} ${className}`}
      style={style}
      role={labelArtwork ? "img" : undefined}
      aria-label={labelArtwork ? `Placeholder artwork: ${project.description}` : undefined}
      aria-hidden={labelArtwork ? undefined : true}
    >
      <span className="artwork__shape artwork__shape--one" />
      <span className="artwork__shape artwork__shape--two" />
      <span className="artwork__shape artwork__shape--three" />
      <span className="artwork__grain" />
      <span className="artwork__caption">Placeholder artwork</span>
    </div>
  );
}
