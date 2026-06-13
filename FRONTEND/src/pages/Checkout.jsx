import { useState } from "react";

function Checkout({ cart, totalPrice, setCart }) {
  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const validateStep2 = () => {
    if (!name || !email || !phone || !address) {
      alert("Please fill all details");
      return false;
    }
    if (!email.includes("@")) {
      alert("Invalid email");
      return false;
    }
    if (phone.length !== 10) {
      alert("Phone must be 10 digits");
      return false;
    }
    return true;
  };

  // ✅ FIXED: NOW SAVES TO MONGODB
  const handlePlaceOrder = async () => {
    const order = {
      customerName: name,
      email,
      phone,
      address,
      payment,
      items: cart,
      total: totalPrice,
      status: "Processing",
      orderDate: new Date().toLocaleString(),
    };

    try {
      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      const data = await res.json();
      console.log("Order saved:", data);

      setCart([]);

      alert("🎉 Order Placed Successfully!");
    } catch (err) {
      console.log(err);
      alert("Failed to place order");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛒 Checkout Wizard</h2>

      {/* STEP INDICATOR */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {["Cart", "Address", "Payment", "Review"].map((s, i) => (
          <div
            key={i}
            style={{
              padding: "8px 12px",
              borderRadius: "20px",
              background: step === i + 1 ? "#22c55e" : "#e5e7eb",
              color: step === i + 1 ? "white" : "black",
              fontSize: "14px",
            }}
          >
            {i + 1}. {s}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div>
          <h3>Cart Review</h3>

          {cart.map((item) => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              {item.name} × {item.quantity} = ₹
              {item.price * item.quantity}
            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>

          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div>
          <h3>Delivery Details</h3>

          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={{ ...inputStyle, height: "80px" }}
          />

          <div>
            <button onClick={prevStep}>Back</button>{" "}
            <button
              onClick={() => {
                if (validateStep2()) nextStep();
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div>
          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              checked={payment === "COD"}
              onChange={() => setPayment("COD")}
            />
            Cash on Delivery
          </label>

          <br />

          <label>
            <input
              type="radio"
              checked={payment === "UPI"}
              onChange={() => setPayment("UPI")}
            />
            UPI
          </label>

          <br />

          <label>
            <input
              type="radio"
              checked={payment === "CARD"}
              onChange={() => setPayment("CARD")}
            />
            Card
          </label>

          <div style={{ marginTop: "20px" }}>
            <button onClick={prevStep}>Back</button>{" "}
            <button onClick={nextStep}>Next</button>
          </div>
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div>
          <h3>Final Review</h3>

          <p><b>Name:</b> {name}</p>
          <p><b>Email:</b> {email}</p>
          <p><b>Phone:</b> {phone}</p>
          <p><b>Address:</b> {address}</p>
          <p><b>Payment:</b> {payment}</p>

          <h4>Items</h4>

          {cart.map((item) => (
            <div key={item.id}>
              {item.name} × {item.quantity}
            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>

          <div>
            <button onClick={prevStep}>Back</button>{" "}
            <button
              onClick={handlePlaceOrder}
              style={{ background: "green", color: "white" }}
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

export default Checkout;