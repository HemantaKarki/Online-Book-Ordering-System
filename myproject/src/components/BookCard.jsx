import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-52 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{book.title}</h2>
        <p className="text-gray-600">{book.author}</p>
        <p className="text-blue-700 font-bold mt-2">Rs. {book.price}</p>
        <Link
          to={`/book/${book.id}`}
          className="inline-block mt-3 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
