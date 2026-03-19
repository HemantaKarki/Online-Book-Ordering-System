import { useParams } from "react-router-dom";

// Dummy book data (you can fetch from backend later)
const books = [
    {
        id: 1,
        title: "Fairy Tale",
        author: "Stephen King",
        price: 450,
        description: "A complete guide to mastering React from scratch.",
        image: "Fairy_Tale_(Stephen_King).png",
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "Ram Nepali",
        price: 399,
        description: "Step-by-step guide to learn JavaScript fundamentals.",
        image: "images (1).jpg",
    },
];

export default function BookDetails() {
    const { id } = useParams();
    const book = books.find((b) => b.id === parseInt(id));

    if (!book) return <div className="p-8 text-red-500">Book not found.</div>;

    return (
        <div className="max-w-4xl mx-auto p-6 mt-6 bg-white shadow-lg rounded-lg">
            <div className="flex flex-col md:flex-row gap-8">
                <img
                    src={book.image}
                    alt={book.title}
                    className="w-full md:w-1/3 object-cover rounded-lg"
                />

                <div className="flex-1">
                    <h1 className="text-3xl font-bold">{book.title}</h1>
                    <p className="text-gray-600 mt-2">by {book.author}</p>

                    <p className="mt-4 text-gray-800">{book.description}</p>

                    <p className="text-blue-700 font-bold text-xl mt-4">
                        Rs. {book.price}
                    </p>

                    <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
