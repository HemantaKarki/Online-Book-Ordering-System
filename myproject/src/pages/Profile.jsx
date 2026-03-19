import { Link } from "react-router-dom";

export default function Profile() {
  // Dummy user data
  const user = {
    name: "Hemanta Karki",
    email: "hemantakarki938@.com",
    phone: "9834898469",
    address: "Kathmandu, Nepal",
    joined: "2025-01-15",
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 via-blue to-purple-300 py-10 px-4">
      <div className="max-w-3xl mx-auto p-8 bg-white shadow-xl rounded-xl">
        <h1 className="text-3xl font-bold mb-6 text-blue-800 text-center">
          👤 My Profile
        </h1>

        <div className="space-y-4 text-gray-700 text-lg">
          <div>
            <span className="font-semibold">Name:</span> {user.name}
          </div>
          <div>
            <span className="font-semibold">Email:</span> {user.email}
          </div>
          <div>
            <span className="font-semibold">Phone:</span> {user.phone}
          </div>
          <div>
            <span className="font-semibold">Address:</span> {user.address}
          </div>
          <div>
            <span className="font-semibold">Member Since:</span> {user.joined}
          </div>
        </div>

        <div className="text-center mt-8">
          <Link to="/edit-profile">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow transition duration-200">
              Edit Profile
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
