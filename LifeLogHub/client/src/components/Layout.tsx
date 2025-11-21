import React from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  BookOpen, 
  Film, 
  Music, 
  PenTool, 
  LayoutGrid, 
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import generatedImage from '@assets/generated_images/abstract_artistic_header_background_with_warm_tones.png'

const NAV_ITEMS = [
  { label: "Overview", icon: LayoutGrid, href: "/" },
  { label: "Journal", icon: PenTool, href: "/blog" },
  { label: "Cinema", icon: Film, href: "/movies" },
  { label: "Library", icon: BookOpen, href: "/books" },
  { label: "Records", icon: Music, href: "/music" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 mb-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
             <img src={generatedImage} className="w-full h-full object-cover" alt="Profile" />
          </div>
          <div>
            <h1 className="font-serif font-medium text-lg leading-none">My Log</h1>
            <p className="text-xs text-muted-foreground mt-1">Cultural Diary</p>
          </div>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/5 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </a>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-border/40">
        <p className="text-xs text-muted-foreground">
          © 2025 My Cultural Log.
          <br />
          Built with Replit.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex font-sans text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 border-r border-border/40 fixed inset-y-0 bg-sidebar">
        <NavContent />
      </aside>

      {/* Mobile Nav */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-border/40 bg-background/80 backdrop-blur-md z-50 px-4 flex items-center justify-between">
        <span className="font-serif font-medium">My Log</span>
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 bg-sidebar border-r border-border/40">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-20 md:pt-0">
        <div className="max-w-5xl mx-auto p-6 md:p-12 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
