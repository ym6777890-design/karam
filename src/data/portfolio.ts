export type ProjectCategory = "Portraits" | "Places" | "Objects" | "Studies";
export type ArtComposition = "arch" | "horizon" | "orbit" | "still-life" | "columns";
export type ProjectScale = "wide" | "portrait" | "balanced";

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  medium: string;
  palette: readonly [string, string, string];
  composition: ArtComposition;
  scale: ProjectScale;
  description: string;
}

export const categories = ["All", "Portraits", "Places", "Objects", "Studies"] as const;
export type GalleryCategory = (typeof categories)[number];

export const siteConfig = {
  name: "Field / Form",
  descriptor: "Image archive",
  heroTitle: "The shape of a moment.",
  heroDescription:
    "A collection of quiet studies in light, form, and the spaces between.",
  heroNote: "Independent image-making · Selected studies",
  aboutTitle: "Looking is a way of staying.",
  aboutCopy:
    "The most interesting frame is often the one just before anything happens. This portfolio is a small study in attention—built around changing light, tactile surfaces, and a sense of space.",
  aboutDetail:
    "The work moves between portraits, places, and still-life compositions, always searching for the detail that makes an ordinary scene feel newly seen.",
  contactTitle: "Have a frame in mind?",
  contactDescription:
    "Use this sample form to explore the interface. Submissions are not sent or stored.",
  footerLine: "A quieter way to look.",
} as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "soft-geometry",
    title: "Soft Geometry",
    category: "Objects",
    year: "2025",
    medium: "Form study",
    palette: ["#b48061", "#645e4f", "#d0b592"],
    composition: "arch",
    scale: "portrait",
    description: "Abstract arch shapes in muted clay and olive tones.",
  },
  {
    id: "tide-study",
    title: "Tide Study",
    category: "Places",
    year: "2025",
    medium: "Landscape study",
    palette: ["#647976", "#b8aa8a", "#d6c6a9"],
    composition: "horizon",
    scale: "balanced",
    description: "Layered horizon shapes in soft blue-green and sand.",
  },
  {
    id: "passing-shape",
    title: "A Passing Shape",
    category: "Portraits",
    year: "2024",
    medium: "Figure study",
    palette: ["#986c5b", "#302d2b", "#c89d7a"],
    composition: "orbit",
    scale: "wide",
    description: "An abstract silhouette framed by a warm circular form.",
  },
  {
    id: "quiet-arrangement",
    title: "Quiet Arrangement",
    category: "Objects",
    year: "2025",
    medium: "Still life study",
    palette: ["#8a8066", "#373d35", "#c6b89a"],
    composition: "still-life",
    scale: "wide",
    description: "A geometric still life of overlapping forms.",
  },
  {
    id: "late-light",
    title: "Late Light",
    category: "Places",
    year: "2024",
    medium: "Light study",
    palette: ["#bf835d", "#55484a", "#dfb990"],
    composition: "columns",
    scale: "portrait",
    description: "Warm vertical shapes against a muted dusk-colored ground.",
  },
  {
    id: "still-moving",
    title: "Still / Moving",
    category: "Studies",
    year: "2025",
    medium: "Motion study",
    palette: ["#8a9b91", "#3c4d48", "#d4cdb9"],
    composition: "orbit",
    scale: "balanced",
    description: "Soft overlapping circular shapes in sage and stone.",
  },
  {
    id: "open-interval",
    title: "Open Interval",
    category: "Portraits",
    year: "2024",
    medium: "Figure study",
    palette: ["#a37764", "#66574b", "#d1b598"],
    composition: "arch",
    scale: "balanced",
    description: "An open arch composition in warm neutral colors.",
  },
  {
    id: "salt-lines",
    title: "Salt Lines",
    category: "Studies",
    year: "2025",
    medium: "Surface study",
    palette: ["#8a9488", "#4b5a56", "#c9bea6"],
    composition: "horizon",
    scale: "wide",
    description: "Fine horizontal layers in sea glass and stone colors.",
  },
];
