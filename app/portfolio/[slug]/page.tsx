import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioDetail from "@/components/portfolio/PortfolioDetail";
import GetInTouch from "@/components/home/GetInTouch";
import { getPage, portfolioPages } from "@/data/portfolio";
import "./portfolio-detail.css";

type Props = { params: Promise<{ slug: string }> };

// Pre-build /portfolio/uiux, /portfolio/web, /portfolio/app ...
export function generateStaticParams() {
  return portfolioPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  return { title: page ? `${page.breadcrumb} Portfolio` : "Portfolio" };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  return (
    <>
      <PortfolioDetail page={page} />
      <GetInTouch />
    </>
  );
}