import { useState } from "react";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Music as MusicIcon, Trash2, Disc } from "lucide-react";

export default function Music() {
  const { music, addMusic, deleteMusic } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("5");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMusic({
      title,
      artist,
      album,
      year,
      rating: parseInt(rating),
    });
    setIsOpen(false);
    setTitle("");
    setArtist("");
    setAlbum("");
    setYear("");
    setRating("5");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="font-serif text-4xl font-medium">Records</h1>
           <p className="text-muted-foreground mt-2">Albums on heavy rotation.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Add Record
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Add Record</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Song/Album</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Artist</label>
                  <Input value={artist} onChange={(e) => setArtist(e.target.value)} required />
                </div>
              </div>
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Album Name</label>
                  <Input value={album} onChange={(e) => setAlbum(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Year</label>
                  <Input value={year} onChange={(e) => setYear(e.target.value)} required />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit">Save</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {music.map((item) => (
          <div key={item.id} className="group flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-all">
             <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground">
                <Disc className="w-6 h-6" />
             </div>
             
             <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate">{item.title}</h3>
                <p className="text-sm text-muted-foreground truncate">{item.artist} • {item.album}</p>
             </div>

             <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground font-mono">{item.year}</span>
                <button 
                   onClick={() => deleteMusic(item.id)}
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
