"use client";

import Link from "next/link";
import ArticleBadge from "./ArticleBadge";
import { articles, formatDate } from "@/data/articles";

export default function ArticlesList() {
  return (
    <section id="articles" className="min-h-screen flex items-center justify-center snap-start bg-background text-foreground py-16">
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Articles & Case Studies
        </h2>
        <div className="space-y-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={article.slug}
              className="block p-6 rounded-lg border border-foreground/10 hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <ArticleBadge type={article.type} />
                    <time className="text-sm text-foreground/60">
                      {formatDate(article.date)}
                    </time>
                  </div>
                  <h3 className="text-xl font-semibold leading-tight">
                    {article.title}
                  </h3>
                  {article.excerpt && (
                    <p className="text-foreground/70 text-sm">{article.excerpt}</p>
                  )}
                </div>
                <span className="text-primary font-medium text-sm whitespace-nowrap">
                  Read more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
