import { useApp } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { posts, movies, books, music } = useApp();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="space-y-4 py-8">
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground">
          Welcome back.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          This is my digital garden where I collect the things that move me. 
          Here you'll find my thoughts on cinema, literature, music, and life.
        </p>
      </div>

      {/* Recent Journal */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-border/40 pb-4">
          <h2 className="font-serif text-2xl text-foreground">Latest Journal</h2>
          <Link href="/blog">
            <a className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors">
              View all <ArrowRight className="w-3 h-3" />
            </a>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.slice(0, 2).map((post) => (
            <Card key={post.id} className="group hover:border-primary/20 transition-all duration-300 hover:shadow-sm bg-card">
              <CardHeader>
                <div className="text-xs font-medium text-primary mb-2">{post.date}</div>
                <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                  {post.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Media Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-border/40 pb-4">
          <h2 className="font-serif text-2xl text-foreground">Recently Consumed</h2>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {/* Movie */}
          {movies[0] && (
            <div className="space-y-3">
               <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Watched</h3>
               <div className="aspect-[2/3] bg-muted rounded-md overflow-hidden relative group">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <div className="font-serif text-lg">{movies[0].title}</div>
                    <div className="flex gap-0.5 text-yellow-400 mt-1">
                      {Array.from({ length: movies[0].rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
               </div>
            </div>
          )}

          {/* Book */}
          {books[0] && (
            <div className="space-y-3">
               <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Reading</h3>
               <div className="aspect-[2/3] bg-secondary/30 rounded-md overflow-hidden relative flex items-center justify-center border border-border">
                  <div className="text-center p-6">
                    <div className="font-serif text-xl mb-2">{books[0].title}</div>
                    <div className="text-sm text-muted-foreground">by {books[0].author}</div>
                  </div>
               </div>
            </div>
          )}

          {/* Music */}
          {music[0] && (
            <div className="space-y-3">
               <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Listening</h3>
               <div className="aspect-square bg-muted rounded-md overflow-hidden relative flex items-center justify-center border border-border">
                 <div className="w-24 h-24 rounded-full bg-foreground/5 animate-[spin_10s_linear_infinite] flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-background" />
                 </div>
                 <div className="absolute bottom-4 left-4 right-4 text-center">
                    <div className="font-medium text-sm">{music[0].title}</div>
                    <div className="text-xs text-muted-foreground">{music[0].artist}</div>
                 </div>
               </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
