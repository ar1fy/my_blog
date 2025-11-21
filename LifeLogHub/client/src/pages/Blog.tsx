import { useState } from "react";
import { useApp, Post } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { format } from "date-fns";

export default function Blog() {
  const { posts, addPost, deletePost } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPost({
      title,
      content,
      date: format(new Date(), "yyyy-MM-dd"),
      readTime: `${Math.ceil(content.split(" ").length / 200)} min read`,
    });
    setIsOpen(false);
    setTitle("");
    setContent("");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="font-serif text-4xl font-medium">Journal</h1>
           <p className="text-muted-foreground mt-2">Thoughts, essays, and ramblings.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> New Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Write Entry</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="Enter a title..."
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Content</label>
                <Textarea 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)} 
                  placeholder="Write your thoughts..."
                  className="min-h-[200px] resize-none"
                  required
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit">Publish</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-8">
        {posts.map((post) => (
          <article key={post.id} className="group relative border-l-2 border-border pl-6 py-2 hover:border-primary transition-colors">
             <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
             </div>
             <h2 className="font-serif text-2xl font-medium mb-3 group-hover:text-primary transition-colors">
               {post.title}
             </h2>
             <p className="text-muted-foreground leading-relaxed max-w-3xl">
               {post.content}
             </p>
             
             <button 
               onClick={() => deletePost(post.id)}
               className="absolute top-2 right-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
             >
               <Trash2 className="w-4 h-4" />
             </button>
          </article>
        ))}
      </div>
    </div>
  );
}
