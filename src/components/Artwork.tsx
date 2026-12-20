import type { PortfolioProject } from "../data/portfolio";

interface ArtworkProps {
  project: PortfolioProject;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}

export default function Artwork({
  project,
  className = "",
  loading = "lazy",
  fetchPriority = "auto",
}: ArtworkProps) {
  return (
    <img
      alt={project.alt}
      className={`artwork ${className}`}
      decoding="async"
      fetchPriority={fetchPriority}
      height="1394"
      loading={loading}
      src={project.image}
      width="1125"
    />
  );
}
