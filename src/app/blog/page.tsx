import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock Data
const posts = [
    {
        slug: "future-of-seo-2025",
        title: "The Future of SEO: What to Expect in 2025",
        excerpt: "Discover the emerging trends that will shape the search engine landscape in the coming years. Voice search, AI, and more.",
        date: "Oct 12, 2024",
        author: "Alex Johnson",
        category: "SEO",
        image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800"
    },
    {
        slug: "social-media-growth-hacks",
        title: "10 Social Media Growth Hacks for Small Businesses",
        excerpt: "Learn how to leverage social platforms to build a community and drive sales without a massive budget.",
        date: "Oct 08, 2024",
        author: "Sarah Smith",
        category: "Social Media",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800"
    },
    {
        slug: "content-marketing-strategy",
        title: "Building a Content Strategy That Converts",
        excerpt: "Stop creating content for the sake of it. Here is how to map your content to the buyer journey.",
        date: "Sep 25, 2024",
        author: "Mike Brown",
        category: "Content",
        image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=800"
    },
    {
        slug: "email-marketing-tips",
        title: "Email Marketing Dead? Think Again.",
        excerpt: "Why email remains the highest ROI channel and how to revitalize your newsletters.",
        date: "Sep 15, 2024",
        author: "Lisa Ray",
        category: "Email",
        image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=800"
    }
];

export default function BlogPage() {
    return (
        <div className="container mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">Our Blog</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Insights, strategies, and news from the world of digital marketing.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                {posts.map((post) => (
                    <article key={post.slug} className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg">
                        <div className="aspect-video w-full overflow-hidden bg-muted">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                                <span className="bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                                    {post.category}
                                </span>
                                <div className="flex items-center gap-1">
                                    <Calendar size={12} />
                                    {post.date}
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors">
                                <Link href={`/blog/${post.slug}`}>
                                    <span className="absolute inset-0 z-10" />
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="text-muted-foreground mb-6 line-clamp-2">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                        {post.author.charAt(0)}
                                    </div>
                                    {post.author}
                                </div>
                                <div className="text-primary font-medium text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                    Read Article <ArrowRight size={14} />
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
