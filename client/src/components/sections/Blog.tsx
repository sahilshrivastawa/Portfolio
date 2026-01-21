import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import blogImg1 from "@assets/generated_images/technical_blog_article_thumbnail_graph.png";

const posts = [
  {
    title: "Optimizing WebGL Render Loops",
    excerpt: "A deep dive into buffer management and memory allocation for high-performance 3D visualizations in React.",
    date: "May 12, 2025",
    readTime: "8 min read",
    image: blogImg1,
    category: "Graphics"
  },
  {
    title: "The Future of Serverless Edge",
    excerpt: "Exploring the trade-offs between cold starts and global distribution in modern cloud architectures.",
    date: "May 05, 2025",
    readTime: "6 min read",
    image: blogImg1, 
    category: "Architecture"
  }
];

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-gradient">Technical Insights</h2>
            <p className="text-muted-foreground">Articles about software engineering, design systems, and emerging technologies.</p>
          </div>
          <Button variant="ghost" className="group">
            View All Posts <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card/30 border-white/5 overflow-hidden group hover:border-primary/30 transition-all cursor-pointer">
                <div className="flex flex-col sm:flex-row h-full">
                  <div className="sm:w-1/3 relative overflow-hidden h-48 sm:h-auto">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-2 left-2 px-2 py-1 rounded bg-primary/20 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {post.category}
                    </div>
                  </div>
                  <CardContent className="sm:w-2/3 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 text-[10px] text-muted-foreground mb-3 uppercase tracking-widest font-bold">
                        <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                    </div>
                    <div className="flex items-center text-primary text-xs font-bold gap-1">
                      Read Article <BookOpen size={14} />
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
