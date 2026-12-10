export interface Article {
  slug: string;
  title: string;
  type: "blog-post" | "case-study";
  date: string;
  excerpt?: string;
}

export const articles: Article[] = [
  {
    slug: "/articles/case-study-travel-company",
    title: "How we cut a travel operator's manual workload with AI automation",
    type: "case-study",
    date: "2026-01-25",
    excerpt:
      "A Romanian travel company was drowning in repetitive back-office work. We built an AI automation that handled it end-to-end.",
  },
  {
    slug: "/blog/5-annoying-tasks",
    title: "The 5 Most Annoying Tasks in Every Business",
    type: "blog-post",
    date: "2026-01-13",
    excerpt:
      "Every business has friction. These five annoyances reveal something fundamental about the future of work.",
  },
];

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}