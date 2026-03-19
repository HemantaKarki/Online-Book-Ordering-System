export default function Orders() {
  // Dummy order data
  const orders = [
    {
      id: "ORD001",
      date: "2025-06-21",
      status: "Delivered",
      total: 850,
      items: [
        { title: "Fairy Tale", quantity: 1, price: 450 },
        { title: "Automic Habit", quantity: 1, price: 400 },
      ],
    },
    {
      id: "ORD002",
      date: "2025-06-18",
      status: "Shipped",
      total: 299,
      items: [
        { title: "Karnali Blues", quantity: 1, price: 299 },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 mt-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">📦 Your Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet. Start shopping now!</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-gray-200 rounded p-4 shadow-sm"
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                  <p className="text-sm text-gray-500">Date: {order.date}</p>
                </div>
                <div>
                  <span
                    className={`px-2 py-1 text-sm rounded font-medium ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Shipped"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div>
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm py-1">
                    <span>
                      {item.title} × {item.quantity}
                    </span>
                    <span>Rs. {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="text-right mt-3 font-bold">
                Total: Rs. {order.total}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
