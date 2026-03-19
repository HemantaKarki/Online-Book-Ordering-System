import BookCard from "../components/BookCard";

// Dummy book data (replace with backend/API later)
const books = [
  {
    id: 1,
    title: "Fairy Tale",
    author: "Stephen king",
    price: 450,
    image: "Fairy_Tale_(Stephen_King).png"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "Ram Nepali",
    price: 399,
    image: "images (1).jpg"
  },
  {
    id: 3,
    title: "Karnali Blues",
    author: "Sita Dev",
    price: 299,
    image: "karnali_blues.png"
  },
    {
    id: 3,
    title: "Home Alone",
    author: "Tonil Separd",
    price: 499,
    image: "Homealone.jpg"
  },
    {
    id: 3,
    title: "Muna madan",
    author: "Laxmi Parshad Devkota",
    price: 399,
    image: "Muna_Madan_-_book_cover.jpg"
  },
    {
    id: 3,
    title: "Shirish Ko Phool",
    author: "Parijat",
    price: 199,
    image: "Shirish_ko_Phool.jpg"
  }
];

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">📚 Featured Books</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
