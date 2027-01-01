import { cache } from "react";
import PostDetailClient from "./PostDetailClient";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://a6newsinfra.com"
).replace(/\/+$/, "");

const BACKEND_URL = (
  process.env.INTERNAL_BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "https://a6newsinfra.com"
).replace(/\/+$/, "");

function getOgImage(thumbnail, title) {
  const alt = title || "A6News Infra";
  const fallback = {
    url: `${SITE_URL}/logo.png`,
    secureUrl: `${SITE_URL}/logo.png`,
    width: 512,
    height: 512,
    type: "image/png",
    alt,
  };

  if (!thumbnail || typeof thumbnail !== "string" || !thumbnail.trim()) {
    return fallback;
  }

  const trimmed = thumbnail.trim();

  try {
    const parsed = new URL(trimmed);
    if (
      parsed.hostname === "res.cloudinary.com" &&
      parsed.pathname.includes("/image/upload/")
    ) {
      const [before, after] = parsed.pathname.split("/image/upload/");
      const versionMatch = after.match(/(?:^|\/)(v\d+\/.+)$/);
      const assetPath = versionMatch ? versionMatch[1] : after;
      const jpgPath = assetPath.replace(
        /\.(png|jpg|jpeg|webp|gif|avif|heic)$/i,
        ".jpg"
      );
      const ogUrl = `https://res.cloudinary.com${before}/image/upload/c_pad,b_auto:predominant,w_1200,h_630,f_jpg,q_75/${jpgPath}`;
      return {
        url: ogUrl,
        secureUrl: ogUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt,
      };
    }

    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      return { url: trimmed, alt };
    }
  } catch {
    if (trimmed.startsWith("/")) {
      return { url: `${SITE_URL}${trimmed}`, alt };
    }
    return fallback;
  }

  return fallback;
}

function buildDescription(post) {
  if (post?.subtitle && typeof post.subtitle === "string" && post.subtitle.trim()) {
    return post.subtitle.trim();
  }
  if (post?.content && typeof post.content === "string") {
    const clean = post.content.replace(/\s+/g, " ").trim();
    if (clean.length > 0) {
      return clean.length > 160 ? `${clean.slice(0, 157)}...` : clean;
    }
  }
  return "A6News Infra — జాతీయ రహదారులు, రైల్వేలు, విమానాశ్రయాలు మరియు మౌలిక సదుపాయాల తాజా వార్తలు";
}

const fetchPostBySlug = cache(async (slug) => {
  if (!slug || slug === "undefined" || slug === "null") {
    return null;
  }

  try {
    const res = await fetch(
      `${BACKEND_URL}/api/posts/${encodeURIComponent(slug)}`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (data?.success && data?.data) {
      return data.data;
    }
    return null;
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    const fallbackUrl = `${SITE_URL}/logo.png`;
    const fallbackDescription =
      "Trusted real-time updates on National Highways, Expressways, Railways, Airports, Ports, Capital Projects, and Infrastructure Development.";
    return {
      title: "A6News Infra",
      description: fallbackDescription,
      openGraph: {
        type: "article",
        siteName: "A6News Infra",
        locale: "te_IN",
        title: "A6News Infra",
        description: fallbackDescription,
        images: [
          {
            url: fallbackUrl,
            secureUrl: fallbackUrl,
            width: 512,
            height: 512,
            type: "image/png",
            alt: "A6News Infra",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "A6News Infra",
        description: fallbackDescription,
        images: [fallbackUrl],
      },
    };
  }

  const postUrl = `${SITE_URL}/posts/${encodeURIComponent(post.slug || slug)}`;
  const description = buildDescription(post);
  const ogImage = getOgImage(post.thumbnail, post.title);

  return {
    title: `${post.title} | A6News Infra`,
    description,
    alternates: { canonical: postUrl },
    openGraph: {
      type: "article",
      url: postUrl,
      siteName: "A6News Infra",
      locale: "te_IN",
      title: post.title,
      description,
      publishedTime: post.createdAt || undefined,
      modifiedTime: post.updatedAt || undefined,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [ogImage.url],
    },
  };
}

export default async function SinglePostPage({ params }) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  return <PostDetailClient slug={slug} initialPost={post} />;
}
