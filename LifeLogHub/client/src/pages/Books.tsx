import { useState } from "react";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, BookOpen } from "lucide-react";

export default function Books() {
  const { books, addBook, deleteBook } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("To Read");
  const [review, setReview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBook({
      title,
      author,
      year,
      rating: 0, // Default
      status: status as any,
      review,
    });
    setIsOpen(false);
    setTitle("");
    setAuthor("");
    setYear("");
    setReview("");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="font-serif text-4xl font-medium">Library</h1>
           <p className="text-muted-foreground mt-2">Books read and to-be-read.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Add Book
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Add Book</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Author</label>
                  <Input value={author} onChange={(e) => setAuthor(e.target.value)} required />
                </div>
              </div>
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Year</label>
                  <Input value={year} onChange={(e) => setYear(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                   <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Reading">Reading</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="To Read">To Read</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <Textarea 
                  value={review} 
                  onChange={(e) => setReview(e.target.value)} 
                  placeholder="Key takeaways..."
                  className="resize-none"
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit">AddTo Shelf</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => (
          <div key={book.id} className="group flex flex-col">
             <div className="aspect-[2/3] bg-secondary/20 rounded-r-md border-l-4 border-l-primary/80 border-y border-r border-border p-4 flex flex-col justify-between hover:shadow-lg transition-all relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/5 pointer-events-none" />
                
                <div>
                   <h3 className="font-serif text-lg font-bold leading-tight">{book.title}</h3>
                   <div className="text-sm text-muted-foreground mt-1 italic">{book.author}</div>
                </div>

                <div className="mt-4">
                   <span className={`
                      inline-block px-2 py-1 rounded-full text-[10px] uppercase tracking-wider font-medium
                      ${book.status === 'Reading' ? 'bg-primary/10 text-primary' : 
                        book.status === 'Completed' ? 'bg-green-500/10 text-green-700' : 
                        'bg-muted text-muted-foreground'}
                   `}>
                     {book.status}
                   </span>
                </div>
             </div>
             
             <div className="mt-3 flex items-center justify-between px-1">
                <p className="text-xs text-muted-foreground line-clamp-1 w-3/4">{book.review || "No notes"}</p>
                <button 
                   onClick={() => deleteBook(book.id)}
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
