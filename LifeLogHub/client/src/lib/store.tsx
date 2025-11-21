import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export type Post = {
  id: string;
  title: string;
  content: string;
  date: string;
  readTime: string;
};

export type Movie = {
  id: string;
  title: string;
  director: string;
  year: string;
  rating: number; // 1-5
  review: string;
  watchedDate: string;
  image?: string;
};

export type Music = {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: string;
  rating: number;
  image?: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  year: string;
  rating: number;
  status: "Reading" | "Completed" | "To Read";
  review: string;
  image?: string;
};

type AppContextType = {
  posts: Post[];
  movies: Movie[];
  music: Music[];
  books: Book[];
  addPost: (post: Omit<Post, "id">) => void;
  addMovie: (movie: Omit<Movie, "id">) => void;
  addMusic: (music: Omit<Music, "id">) => void;
  addBook: (book: Omit<Book, "id">) => void;
  deletePost: (id: string) => void;
  deleteMovie: (id: string) => void;
  deleteMusic: (id: string) => void;
  deleteBook: (id: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Mock Data
const initialPosts: Post[] = [
  {
    id: "1",
    title: "The Art of Slow Living",
    content: "In a world that demands constant speed, I'm learning to embrace the quiet moments...",
    date: "2024-03-15",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Why I Still Buy Vinyl",
    content: "There's something ceremonial about placing the needle on the groove that streaming can't replicate.",
    date: "2024-03-10",
    readTime: "3 min read",
  },
];

const initialMovies: Movie[] = [
  {
    id: "1",
    title: "Past Lives",
    director: "Celine Song",
    year: "2023",
    rating: 5,
    review: "A hauntingly beautiful exploration of destiny and connection.",
    watchedDate: "2024-02-20",
  },
  {
    id: "2",
    title: "Dune: Part Two",
    director: "Denis Villeneuve",
    year: "2024",
    rating: 5,
    review: "A cinematic masterpiece. The scale is unimaginable.",
    watchedDate: "2024-03-01",
  },
];

const initialMusic: Music[] = [
  {
    id: "1",
    title: "Blonde",
    artist: "Frank Ocean",
    album: "Blonde",
    year: "2016",
    rating: 5,
  },
  {
    id: "2",
    title: "For Emma, Forever Ago",
    artist: "Bon Iver",
    album: "For Emma, Forever Ago",
    year: "2007",
    rating: 4,
  },
];

const initialBooks: Book[] = [
  {
    id: "1",
    title: "Kafka on the Shore",
    author: "Haruki Murakami",
    year: "2002",
    rating: 5,
    status: "Completed",
    review: "Surreal, confusing, and absolutely mesmerizing.",
  },
  {
    id: "2",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    year: "2022",
    rating: 4,
    status: "Reading",
    review: "Loving the gaming history references so far.",
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [music, setMusic] = useState<Music[]>(initialMusic);
  const [books, setBooks] = useState<Book[]>(initialBooks);

  const addPost = (post: Omit<Post, "id">) => {
    setPosts([{ ...post, id: Math.random().toString(36).substr(2, 9) }, ...posts]);
  };

  const addMovie = (movie: Omit<Movie, "id">) => {
    setMovies([{ ...movie, id: Math.random().toString(36).substr(2, 9) }, ...movies]);
  };

  const addMusic = (newMusic: Omit<Music, "id">) => {
    setMusic([{ ...newMusic, id: Math.random().toString(36).substr(2, 9) }, ...music]);
  };

  const addBook = (book: Omit<Book, "id">) => {
    setBooks([{ ...book, id: Math.random().toString(36).substr(2, 9) }, ...books]);
  };

  const deletePost = (id: string) => setPosts(posts.filter((p) => p.id !== id));
  const deleteMovie = (id: string) => setMovies(movies.filter((m) => m.id !== id));
  const deleteMusic = (id: string) => setMusic(music.filter((m) => m.id !== id));
  const deleteBook = (id: string) => setBooks(books.filter((b) => b.id !== id));

  return (
    <AppContext.Provider
      value={{
        posts,
        movies,
        music,
        books,
        addPost,
        addMovie,
        addMusic,
        addBook,
        deletePost,
        deleteMovie,
        deleteMusic,
        deleteBook,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
