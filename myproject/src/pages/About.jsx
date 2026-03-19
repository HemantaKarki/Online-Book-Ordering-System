export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">About Us</h1>

      <p className="text-gray-700 text-lg mb-6">
        <strong>Annu BookStore Nepal</strong> is an innovative online platform dedicated to helping students,
        professionals, and book lovers access a wide range of books from anywhere in Nepal. We aim to
        simplify the book-buying experience by offering reliable, fast, and affordable book delivery to your doorstep.
      </p>

      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">📌 Our Mission</h2>
        <p className="text-gray-700">
          To make books more accessible to readers across Nepal by providing a smooth, user-friendly,
          and efficient online ordering system that connects readers with the books they love.
        </p>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">🎯 Our Vision</h2>
        <p className="text-gray-700">
          To become Nepal’s most trusted and leading online book platform, promoting reading culture and
          supporting students, readers, and authors through technology.
        </p>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">📚 What We Offer</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-1">
          <li>Wide variety of academic, fiction, and non-fiction books</li>
          <li>Fast and reliable delivery service across Nepal</li>
          <li>Secure payment system</li>
          <li>Easy-to-use platform with a user-friendly interface</li>
          <li>Customer support and return policy</li>
        </ul>
      </div>

      <div className="border-t pt-6 text-sm text-gray-500">
        © {new Date().getFullYear()} AnnuBookStore Nepal. All rights reserved.
      </div>
    </div>
  );
}
