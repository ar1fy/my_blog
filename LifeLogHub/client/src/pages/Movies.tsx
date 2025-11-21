import { useState } from "react";
import { useApp, Movie } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Star, Trash2 } from "lucide-react";
import { format } from "date-fns";

export default function Movies() {
  const { movies, addMovie, deleteMovie } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMovie({
      title,
      director,
      year,
      rating: parseInt(rating),
      review,
      watchedDate: format(new Date(), "yyyy-MM-dd"),
    });
    setIsOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setDirector("");
    setYear("");
    setRating("5");
    setReview("");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="font-serif text-4xl font-medium">Cinema</h1>
           <p className="text-muted-foreground mt-2">Films watched and rated.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Log Movie
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Log Movie</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Year</label>
                  <Input value={year} onChange={(e) => setYear(e.target.value)} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                  <label className="text-sm font-medium">Director</label>
                  <Input value={director} onChange={(e) => setDirector(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rating</label>
                  <Select value={rating} onValueChange={setRating}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">★★★★★</SelectItem>
                      <SelectItem value="4">★★★★☆</SelectItem>
                      <SelectItem value="3">★★★☆☆</SelectItem>
                      <SelectItem value="2">★★☆☆☆</SelectItem>
                      <SelectItem value="1">★☆☆☆☆</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Review</label>
                <Textarea 
                  value={review} 
                  onChange={(e) => setReview(e.target.value)} 
                  placeholder="Brief thoughts..."
                  className="resize-none"
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit">Save to Log</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <div key={movie.id} className="group relative bg-card rounded-lg border border-border p-6 hover:shadow-md transition-all">
             <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-serif text-xl font-medium leading-tight">{movie.title}</h3>
                  <div className="text-sm text-muted-foreground mt-1">{movie.year} • {movie.director}</div>
                </div>
                <div className="flex text-yellow-500/80">
                  <span className="font-bold">{movie.rating}</span>
                  <Star className="w-4 h-4 ml-1 fill-current" />
                </div>
             </div>
             
             <p className="text-sm text-muted-foreground leading-relaxed italic">
               "{movie.review}"
             </p>
             
             <div className="mt-4 text-xs text-muted-foreground/50 pt-4 border-t border-border/50 flex justify-between items-center">
               <span>Watched on {movie.watchedDate}</span>
               <button 
                 onClick={() => deleteMovie(movie.id)}
                 className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
               >
                 <Trash2 className="w-4 h-4" />
               </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
