export default function Company() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">🏢 Our Company</h1>

      <p className="text-gray-700 text-lg mb-6">
        <strong>AnnuBook Nepal Pvt. Ltd.</strong> is a passionate tech-driven company founded by a group of
        students from Tribhuvan University. Our vision is to revolutionize the way books are bought and
        delivered in Nepal — especially in remote regions.
      </p>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">🚀 Why We Started</h2>
        <p className="text-gray-700">
          We saw the challenge students faced in finding affordable academic books and decided to bridge
          that gap through a digital solution. Our platform brings publishers, sellers, and readers together in one place.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">🌟 Our Values</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-1">
          <li>Customer-first approach</li>
          <li>Transparency and trust</li>
          <li>Commitment to education</li>
          <li>Innovation through technology</li>
        </ul>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">👨‍💻 Our Team</h2>
        <p className="text-gray-700">
          We are a team of 6 aspiring tech enthusiasts and entrepreneurs from the BIM program.
          Our initials — <strong>H, K, A, M, D, P</strong> — represent our united vision of creating something meaningful for Nepal.
        </p>
      </div>

      <div className="border-t pt-6 text-sm text-gray-500">
        © {new Date().getFullYear()} BookStore Nepal Pvt. Ltd. | All rights reserved.
      </div>
    </div>
  );
}
