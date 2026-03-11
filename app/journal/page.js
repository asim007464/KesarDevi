import Link from "next/link";

// Mock data — replace with Sanity query later
const MOCK_FEATURED = {
  title: "Why Kasar Devi Exists",
  slug: "why-kasar-devi-exists",
  publishedAt: "2026-01-15",
  excerpt:
    "In a world of shortcuts, we chose the slow path. Cold-pressed almond oil from Kashmir, made with nothing added and nothing taken away.",
  coverImage: null,
};

const MOCK_POSTS = [
  {
    title: "On Purity and Patience",
    slug: "on-purity-and-patience",
    publishedAt: "2026-01-10",
    excerpt:
      "The art of making something simple well requires time. We do not rush the oil from seed to bottle.",
  },
  {
    title: "Kashmir: The Source",
    slug: "kashmir-the-source",
    publishedAt: "2026-01-05",
    excerpt:
      "The almonds of Kashmir carry a quality that cannot be replicated elsewhere. We honour that origin.",
  },
];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const metadata = {
  title: "Journal | Kasar Devi",
  description:
    "Notes on purity, ritual, Kashmir, and the quiet art of making.",
};

export default function JournalPage() {
  return (
    <div className="bg-brand-cream text-brand-teal min-h-screen pt-[64px] md:pt-[80px]">
      <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px] py-[80px] md:py-[120px]">
        {/* Page title */}
        <h1 className="font-serif text-[28px] md:text-[40px] leading-[1.2] mb-[48px] md:mb-[64px]">
          Journal
        </h1>

        {/* Featured (pinned) post */}
        <article className="mb-[64px] md:mb-[80px]">
          <Link
            href={`/journal/${MOCK_FEATURED.slug}`}
            className="group block border-t border-brand-teal/12 pt-[32px] py-[16px] px-[16px] md:px-[24px] -mx-[16px] md:-mx-[24px] rounded-[4px] transition-all duration-200 hover:bg-brand-teal/8"
          >
            <span className="font-sans text-[12px] tracking-[0.18em] uppercase opacity-50 group-hover:opacity-70 transition-opacity">
              Featured
            </span>
            <h2 className="font-serif text-[24px] md:text-[32px] leading-tight mt-[12px] mb-[16px] group-hover:opacity-100 transition-opacity border-b border-transparent group-hover:border-brand-teal/30 pb-[2px] w-fit">
              {MOCK_FEATURED.title}
            </h2>
            <p className="font-sans text-[16px] leading-[1.6] opacity-80 group-hover:opacity-90 transition-opacity mb-[12px] max-w-[680px]">
              {MOCK_FEATURED.excerpt}
            </p>
            <span className="inline-flex items-center gap-[6px] font-sans text-[13px] opacity-55 group-hover:opacity-90 transition-opacity mt-[4px]">
              <time dateTime={MOCK_FEATURED.publishedAt}>
                {formatDate(MOCK_FEATURED.publishedAt)}
              </time>
              <span className="group-hover:opacity-100">→</span>
            </span>
          </Link>
        </article>

        {/* List of posts */}
        <div className="space-y-[48px] md:space-y-[64px]">
          {MOCK_POSTS.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/journal/${post.slug}`}
                className="group block border-t border-brand-teal/12 pt-[24px] py-[16px] px-[16px] md:px-[24px] -mx-[16px] md:-mx-[24px] rounded-[4px] transition-all duration-200 hover:bg-brand-teal/8"
              >
                <h2 className="font-serif text-[20px] md:text-[26px] leading-[1.3] mb-[12px] group-hover:opacity-100 transition-opacity border-b border-transparent group-hover:border-brand-teal/30 pb-[2px] w-fit">
                  {post.title}
                </h2>
                <p className="font-sans text-[15px] md:text-[16px] leading-[1.6] opacity-80 group-hover:opacity-90 transition-opacity mb-[12px] max-w-[680px]">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-[6px] font-sans text-[13px] opacity-55 group-hover:opacity-90 transition-opacity mt-[4px]">
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                  <span className="group-hover:opacity-100">→</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
