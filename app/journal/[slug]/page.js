import Link from "next/link";
import { notFound } from "next/navigation";

// Mock data — replace with Sanity query later
const MOCK_POSTS = {
  "why-kasar-devi-exists": {
    title: "Why Kasar Devi Exists",
    slug: "why-kasar-devi-exists",
    publishedAt: "2026-01-15",
    excerpt:
      "In a world of shortcuts, we chose the slow path. Cold-pressed almond oil from Kashmir, made with nothing added and nothing taken away.",
    body: [
      "We began with a simple question: what if we made almond oil the way it was meant to be made?",
      "No refining. No fragrance. No additives. Just almonds from Kashmir, cold-pressed in small batches, filtered through muslin, and allowed to settle by gravity.",
      "The result is an oil that carries the quiet integrity of its source. It is food-grade. Unrefined. Unaltered. Suitable for internal consumption and for the skin.",
      "Kasar Devi exists for those who prefer what remains simple. For those who believe that the best things are made slowly, with devotion to what is true.",
    ],
    coverImage: null,
  },
  "on-purity-and-patience": {
    title: "On Purity and Patience",
    slug: "on-purity-and-patience",
    publishedAt: "2026-01-10",
    excerpt:
      "The art of making something simple well requires time. We do not rush the oil from seed to bottle.",
    body: [
      "Purity is not a label. It is a practice.",
      "Every batch of Kasar Devi almond oil is made with the same care: sourced from Kashmir, cold-pressed at low temperature, filtered naturally through muslin cloth, and bottled without haste.",
      "We do not rush. We do not add. We do not take away. The oil speaks for itself.",
    ],
    coverImage: null,
  },
  "kashmir-the-source": {
    title: "Kashmir: The Source",
    slug: "kashmir-the-source",
    publishedAt: "2026-01-05",
    excerpt:
      "The almonds of Kashmir carry a quality that cannot be replicated elsewhere. We honour that origin.",
    body: [
      "Kashmir has long been known for its almonds. The climate, the soil, the centuries of cultivation — all contribute to almonds that carry a richness and depth that cannot be replicated elsewhere.",
      "We source our almonds from Kashmir with care. We do not blend. We do not mix. We honour the origin.",
      "The oil you receive is a reflection of that place.",
    ],
    coverImage: null,
  },
};

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = MOCK_POSTS[slug];
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} | Kasar Devi Journal`,
    description: post.excerpt,
  };
}

export default async function JournalPostPage({ params }) {
  const { slug } = await params;
  const post = MOCK_POSTS[slug];
  if (!post) notFound();

  return (
    <div className="bg-brand-cream text-brand-teal min-h-screen pt-[64px] md:pt-[80px]">
      <article className="max-w-[1200px] mx-auto px-[20px] md:px-[80px] py-[80px] md:py-[120px]">
        <div className="max-w-[680px] md:max-w-[760px] mx-auto">
          {/* Back link */}
          <Link
            href="/journal"
            className="inline-block font-sans text-[14px] text-brand-teal opacity-65 hover:opacity-100 transition-opacity mb-[32px] border-b border-transparent hover:border-brand-teal pb-[2px]"
          >
            ← Journal
          </Link>

          {/* Header */}
          <header className="mb-[48px]">
            <h1 className="font-serif text-[28px] md:text-[40px] leading-[1.2] mb-[16px]">
              {post.title}
            </h1>
            <time
              dateTime={post.publishedAt}
              className="font-sans text-[14px] opacity-55"
            >
              {formatDate(post.publishedAt)}
            </time>
          </header>

          {/* Body */}
          <div>
            {post.body.map((paragraph, i) => (
              <p
                key={i}
                className="font-sans text-[16px] md:text-[17px] leading-[1.7] opacity-90 mb-[24px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
