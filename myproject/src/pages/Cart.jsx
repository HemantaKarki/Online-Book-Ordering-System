import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
    // Dummy cart data (replace with real data or Context later)
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            title: "Fairy Tale",
            author: "Stephen King",
            price: 450,
            quantity: 1,
            image: "Fairy_Tale_(Stephen_King).png"
        },
        {
            id: 2,
            title: "Atomic Habits",
            author: "Ram Nepali",
            price: 399,
            quantity: 2,
            image: "images (1).jpg"
        },
    ]);

    const updateQuantity = (id, delta) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="max-w-4xl mx-auto p-6 mt-6 bg-white rounded shadow">
            <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>

            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/" className="text-blue-600 underline">Go shopping</Link>.</p>
            ) : (
                <div className="space-y-4">
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between border-b pb-3"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-20 h-28 object-cover rounded"
                                />
                                <div>
                                    <h2 className="font-semibold">{item.title}</h2>
                                    <p className="text-gray-600 text-sm">{item.author}</p>
                                    <p className="text-blue-600 font-bold mt-1">
                                        Rs. {item.price}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                                >
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                                >
                                    +
                                </button>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-red-500 hover:underline ml-4"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Total Section */}
                    <div className="text-right pt-4 border-t mt-4">
                        <p className="text-xl font-bold">Total: Rs. {total}</p>
                        <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
