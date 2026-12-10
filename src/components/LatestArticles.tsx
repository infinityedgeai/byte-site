import Link from "next/link";
import ArticleBadge from "./ArticleBadge";
import { articles, formatDate } from "@/data/articles";

export default function LatestArticles({ count = 3 }: { count?: number }) {
  const latest = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);

  return (
    <div className="mt-12 w-full border-t border-foreground/10 pt-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm uppercase tracking-[0.2em] text-primary font-semibold">
          Latest articles
        </h2>
        <Link href="#articles" className="text-sm text-primary font-medium">
          View all →
        </Link>
      </div>
      <ul className="divide-y divide-foreground/10">
        {latest.map((a) => (
          <li key={a.slug}>
            <Link
              href={a.slug}
              className="flex flex-col gap-1 py-3 hover:text-primary transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <span className="font-medium">{a.title}</span>
              <span className="flex items-center gap-3 shrink-0">
                <time
                  dateTime={a.date}
                  className="text-sm text-foreground/60"
                >
                  {formatDate(a.date)}
                </time>
                <ArticleBadge type={a.type} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}