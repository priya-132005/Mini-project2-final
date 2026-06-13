import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [openOrderId, setOpenOrderId] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [trackOrder, setTrackOrder] = useState(null);

  // ✅ ALWAYS FRESH DATA
  const fetchOrders = async () => {
    const res = await fetch("http://localhost:5000/orders");
    const data = await res.json();
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ CLOSE MENU ALWAYS (FIX)
  const closeMenu = () => setMenuId(null);

  // ✅ DELETE
  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/orders/${id}`, {
      method: "DELETE",
    });

    closeMenu();
    fetchOrders();
  };

  // ✅ CANCEL (FIXED + FORCES REFRESH)
  const cancelOrder = async (id) => {
  const reason = prompt("Enter cancellation reason (min 5 letters)");

  if (!reason || reason.trim().length < 5) {
    alert("Invalid reason");
    return;
  }

  await fetch(`http://localhost:5000/orders/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      status: "Cancelled",
      cancelReason: reason.trim(),
    }),
  });
  closeMenu();
  fetchOrders();
};

  const toggleOrder = (id) => {
    setOpenOrderId((prev) => (prev === id ? null : id));
  };

  const trackOrderHandler = (order) => {
    setTrackOrder(order);
    closeMenu();
  };

  const steps = [
    "Processing",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const getStepIndex = (status) => steps.indexOf(status);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      <h2>📦 My Orders</h2>

      {orders.length === 0 && <p>No orders found.</p>}

      {orders.map((order) => (
        <div key={order._id} style={{ border: "1px solid #ddd", marginBottom: "10px" }}>

          {/* HEADER */}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>

            <div onClick={() => toggleOrder(order._id)} style={{ cursor: "pointer" }}>
              <b>{order._id}</b>{" "}
              <span style={{ color: order.status === "Cancelled" ? "red" : "green" }}>
                {order.status}
              </span>
            </div>

            {/* MENU */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setMenuId(menuId === order._id ? null : order._id)}>
                ⋮
              </button>

              {menuId === order._id && (
                <div style={{
                  position: "absolute",
                  right: 0,
                  top: 25,
                  background: "white",
                  border: "1px solid #ccc",
                  width: 160,
                  zIndex: 999
                }}>

                  <p onClick={() => trackOrderHandler(order)} style={{ padding: 8, cursor: "pointer" }}>
                    🚚 Track
                  </p>

                  <p onClick={() => cancelOrder(order._id)} style={{ padding: 8, cursor: "pointer" }}>
                    ❌ Cancel
                  </p>

                  <p onClick={() => deleteOrder(order._id)} style={{ padding: 8, cursor: "pointer", color: "red" }}>
                    🗑 Delete
                  </p>

                </div>
              )}
            </div>

          </div>
          {/* DETAILS */}
{openOrderId === order._id && (
  <div style={{ padding: 10 }}>
    <p><b>Name:</b> {order.customerName}</p>
    <p><b>Email:</b> {order.email}</p>
    <p><b>Phone:</b> {order.phone}</p>
    <p><b>Address:</b> {order.address}</p>

   <h4>Items:</h4>

{order.items && order.items.length > 0 ? (
  order.items.map((item, i) => (
    <div key={i}>
      <b>{item.name}</b> × {item.quantity} = ₹{item.price * item.quantity}
    </div>
  ))
) : (
  <p>No items found</p>
)}
    <p><b>Total:</b> ₹{order.total}</p>
  </div>
)}
        </div>
      ))}

      {/* TRACK MODAL */}
      {trackOrder && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.6)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div style={{ background: "white", padding: 20, width: 320 }}>

            <h3>Tracking</h3>
            <p>{trackOrder._id}</p>

            {trackOrder.status === "Cancelled" ? (
              <h3 style={{ color: "red" }}>CANCELLED</h3>
            ) : (
              steps.map((s, i) => (
                <p key={i}>
                  {i <= getStepIndex(trackOrder.status) ? "✔" : "○"} {s}
                </p>
              ))
            )}

            <button onClick={() => setTrackOrder(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;