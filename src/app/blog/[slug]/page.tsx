import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

// Note: In a real app, you would fetch data based on the slug.
// Since we are using static export or just client side for this demo, we'll just show a generic template or reuse mock data logic if we had a data store.
// For simplicity, I'll render a generic "Post Not Found" or a "Demo Post" content if it matches, or just a generic template for any slug.

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    return (
        <article className="container mx-auto px-4 py-20 max-w-4xl">
            <Link href="/blog">
                <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-primary">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog
                </Button>
            </Link>

            <div className="space-y-4 mb-8">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Article Title for {slug.replace(/-/g, " ")}
                </h1>
                <div className="flex items-center gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <User size={16} />
                        <span>Alex Johnson</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>Oct 12, 2024</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>5 min read</span>
                    </div>
                </div>
            </div>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-muted mb-12">
                <img
                    src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=1200"
                    alt="Article Cover"
                    className="h-full w-full object-cover"
                />
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none">
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <h2>The Importance of Strategy</h2>
                <p>
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
                <blockquote>
                    "Marketing is no longer about the stuff that you make, but about the stories you tell." – Seth Godin
                </blockquote>
                <p>
                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                </p>
                <h3>Key Takeaways</h3>
                <ul>
                    <li>Understand your audience deeply.</li>
                    <li>Create consistent, high-quality content.</li>
                    <li>Analyze data to refine your approach.</li>
                </ul>
            </div>
        </article>
    );
}
