import { cache } from "react";
import { unstable_cache } from "next/cache";
import { consultationDestination } from "@/lib/booking";
import { getArticleViewCounts } from "@/lib/google-analytics";
import { fallbackAboutPage, fallbackBlogPage, fallbackContactPage, fallbackHomePage, fallbackNavigation, fallbackPortfolioPage, fallbackServicesPage, fallbackSiteSettings, fallbackSuccessStoriesPage } from "@/content/fallbacks";
import { fallbackSolutionPages, getFallbackSolutionPage } from "@/content/solution-pages";
import { portalArticle } from "@/content/portal-article";
import { isSanityConfigured } from "@/sanity/env";
import { withSuccessStoriesNavigation } from "@/sanity/lib/links";
import { sanityFetch } from "@/sanity/lib/fetch";
import { aboutPageQuery, articleBySlugQuery, articleSitemapQuery, articleSlugsQuery, articlesQuery, blogPageQuery, contactPageQuery, homePageQuery, navigationQuery, portfolioPageQuery, publicPageSitemapQuery, servicesPageQuery, siteSettingsQuery, solutionPageBySlugQuery, solutionPageSlugsQuery, solutionPagesQuery, solutionSitemapQuery, successStoriesPageQuery, successStoriesQuery, successStoryBySlugQuery, successStorySlugsQuery, successStorySitemapQuery } from "@/sanity/lib/queries";
import type { AboutPage, Article, ArticleCard, ArticleSitemapEntry, BlogPage, ContactPage, HomePage, Navigation, PortfolioPage, PublicPageSitemapEntry, ServicesPage, SiteSettings, SolutionPage, SolutionSitemapEntry, SuccessStoriesPage, SuccessStory, SuccessStoryCard } from "@/sanity/lib/types";

function withFallback<T>(value: T | null, fallback: T, name: string): T {
  if (!value && process.env.NODE_ENV === "development") console.warn(`[sanity] Missing ${name}; rendering temporary fallback content.`);
  return value || fallback;
}

export const getSiteSettings = cache(async () => withFallback(await sanityFetch<SiteSettings>({ query: siteSettingsQuery, tag: "siteSettings" }), fallbackSiteSettings, "siteSettings"));
export const getSiteSettingsForMetadata = cache(async () => withFallback(await sanityFetch<SiteSettings>({ query: siteSettingsQuery, tag: "siteSettings", stega: false }), fallbackSiteSettings, "siteSettings"));
export const getNavigation = cache(async () => {
  const navigation = withFallback(await sanityFetch<Navigation>({ query: navigationQuery, tag: "navigation" }), fallbackNavigation, "navigation");
  return withSuccessStoriesNavigation({ ...navigation, headerCta: consultationDestination(navigation.headerCta) });
});
export const getHomePage = cache(async () => withFallback(await sanityFetch<HomePage>({ query: homePageQuery, tag: "homePage" }), fallbackHomePage, "homePage"));
export const getAboutPage = cache(async () => withFallback(await sanityFetch<AboutPage>({ query: aboutPageQuery, tag: "aboutPage" }), fallbackAboutPage, "aboutPage"));
export const getServicesPage = cache(async () => withFallback(await sanityFetch<ServicesPage>({ query: servicesPageQuery, tag: "servicesPage" }), fallbackServicesPage, "servicesPage"));
export const getPortfolioPage = cache(async () => withFallback(await sanityFetch<PortfolioPage>({ query: portfolioPageQuery, tag: "portfolioPage" }), fallbackPortfolioPage, "portfolioPage"));
export const getBlogPage = cache(async () => withFallback(await sanityFetch<BlogPage>({ query: blogPageQuery, tag: "blogPage" }), fallbackBlogPage, "blogPage"));
export const getContactPage = cache(async () => withFallback(await sanityFetch<ContactPage>({ query: contactPageQuery, tag: "contactPage" }), fallbackContactPage, "contactPage"));
export const getArticles = cache(async () => includePortalArticle((await sanityFetch<ArticleCard[]>({ query: articlesQuery, tag: "article" })) || [], portalArticle));
export const getCachedArticleViewCounts = unstable_cache(getArticleViewCounts, ["article-view-counts"], { revalidate: 900 });
export const getArticleBySlug = cache(async (slug: string) =>
  (await sanityFetch<Article>({ query: articleBySlugQuery, params: { slug }, tag: "article" })) ?? (slug === portalArticle.slug ? portalArticle : null));
export const getArticleSlugs = cache(async () => [...new Set([...(await sanityFetch<string[]>({ query: articleSlugsQuery, tag: "article", stega: false, requestless: true }) || []), portalArticle.slug])]);
export const getArticleSitemapEntries = cache(async () => includePortalArticle((await sanityFetch<ArticleSitemapEntry[]>({ query: articleSitemapQuery, tag: "article", stega: false, requestless: true })) || [], {
  slug: portalArticle.slug, publishedAt: portalArticle.publishedAt,
}));

function includePortalArticle<T extends { slug: string }>(articles: T[], fallback: T) {
  return articles.some(({ slug }) => slug === fallback.slug) ? articles : [...articles, fallback];
}
export const getPublicPageSitemapEntries = cache(async () =>
  (await sanityFetch<PublicPageSitemapEntry[]>({ query: publicPageSitemapQuery, tag: "publicPage", stega: false, requestless: true })) || [],
);
export const getSolutionPages = cache(async () => {
  const pages = await sanityFetch<SolutionPage[]>({ query: solutionPagesQuery, tag: "solutionPage" });
  return pages ?? (isSanityConfigured ? [] : fallbackSolutionPages);
});
export const getSolutionPageBySlug = cache(async (slug: string) =>
  (await sanityFetch<SolutionPage>({ query: solutionPageBySlugQuery, params: { slug }, tag: "solutionPage" })) || getFallbackSolutionPage(slug) || null,
);
export const getSolutionPageSlugs = cache(async () => {
  const slugs = await sanityFetch<string[]>({ query: solutionPageSlugsQuery, tag: "solutionPage", stega: false, requestless: true });
  return slugs?.length ? slugs : fallbackSolutionPages.map((page) => page.slug);
});
export const getSolutionSitemapEntries = cache(async (): Promise<SolutionSitemapEntry[]> => {
  const entries = await sanityFetch<SolutionSitemapEntry[]>({ query: solutionSitemapQuery, tag: "solutionPage", stega: false, requestless: true });
  return entries?.length ? entries : fallbackSolutionPages.map((page) => ({ slug: page.slug }));
});

export async function getGlobalContent() {
  const [siteSettings, navigation] = await Promise.all([getSiteSettings(), getNavigation()]);
  return { siteSettings, navigation };
}

export async function getSeoData<T extends { seo?: unknown }>(query: string, tag: string, fallback: T) {
  return withFallback(await sanityFetch<T>({ query, tag, stega: false }), fallback, tag);
}

export const getSuccessStoriesPage = cache(async () => {
  const page = withFallback(await sanityFetch<SuccessStoriesPage>({ query: successStoriesPageQuery, tag: "successStoriesPage" }), fallbackSuccessStoriesPage, "successStoriesPage");
  return {
    ...page,
    emptyHeading: page.emptyHeading?.trim() ? page.emptyHeading : fallbackSuccessStoriesPage.emptyHeading,
    emptyDescription: page.emptyDescription?.trim() ? page.emptyDescription : fallbackSuccessStoriesPage.emptyDescription,
  };
});
export const getSuccessStories = cache(async () => (await sanityFetch<SuccessStoryCard[]>({ query: successStoriesQuery, tag: "successStory" })) || []);
export const getSuccessStoryBySlug = cache(async (slug: string) => sanityFetch<SuccessStory>({ query: successStoryBySlugQuery, params: { slug }, tag: "successStory" }));
export const getSuccessStorySlugs = cache(async () => (await sanityFetch<string[]>({ query: successStorySlugsQuery, tag: "successStory", stega: false, requestless: true })) || []);
export const getSuccessStorySitemapEntries = cache(async () => (await sanityFetch<ArticleSitemapEntry[]>({ query: successStorySitemapQuery, tag: "successStory", stega: false, requestless: true })) || []);
