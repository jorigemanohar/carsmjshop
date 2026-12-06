import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Tips for Buying a Used Car",
      date: "March 15, 2024",
      excerpt: "Essential advice for making the right choice when purchasing a second-hand vehicle.",
    },
    {
      id: 2,
      title: "How to Sell Your Car Fast",
      date: "March 10, 2024",
      excerpt: "Learn the best strategies to get your vehicle sold quickly at a fair price.",
    },
    {
      id: 3,
      title: "Vehicle Maintenance Guide",
      date: "March 5, 2024",
      excerpt: "Keep your car in top condition with our comprehensive maintenance checklist.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <h1 className="text-4xl font-bold mb-8">Blog</h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{post.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{post.date}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
