import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";

const Cart = ({ cart, setCart, setCurrentPage }) => {
  const [showForm, setShowForm] = useState(false);
  const [orderData, setOrderData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const updateQuantity = (itemId, change) => {
    const updatedCart = cart
      .map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...orderData, cart }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Order placed successfully!");
        setCart([]);
        setShowForm(false);
        setOrderData({ name: "", address: "", phone: "" });
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  const handleBrowseMenu = () => {
    // Safe navigation - check if setCurrentPage exists
    if (typeof setCurrentPage === "function") {
      setCurrentPage("menu");
    }
    // Fallback to URL hash navigation
    window.location.hash = "menu";
  };

  if (cart.length === 0) {
    return (
      <div style={{ paddingTop: "100px", minHeight: "80vh" }}>
        <Container>
          <Card className="text-center py-5 border-0 shadow">
            <Card.Body className="py-5">
              <div className="mb-4">
                <span style={{ fontSize: "4rem" }}>🛒</span>
              </div>
              <h3 className="text-muted mb-3">Your cart is empty</h3>
              <p className="text-muted mb-4">
                Browse our menu to add delicious pizzas!
              </p>
              <Button
                variant="danger"
                size="lg"
                onClick={handleBrowseMenu}
                className="px-4"
              >
                🍕 Browse Menu
              </Button>
            </Card.Body>
          </Card>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "100px", minHeight: "80vh" }}>
      <Container>
        <Row>
          <Col lg={8}>
            <h2 className="mb-4">Your Cart</h2>
            {cart.map((item) => (
              <Card key={item.id} className="mb-3 shadow-sm">
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={6}>
                      <h5 className="mb-1">{item.name}</h5>
                      <p className="text-muted mb-0">Rs.{item.price} each</p>
                    </Col>
                    <Col md={4}>
                      <div className="d-flex align-items-center">
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          -
                        </Button>
                        <span className="mx-3 fw-bold">{item.quantity}</span>
                        <Button
                          variant="outline-success"
                          size="sm"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </Button>
                      </div>
                    </Col>
                    <Col md={2} className="text-end">
                      <h6 className="mb-0">
                        Rs.{(item.price * item.quantity).toFixed(2)}
                      </h6>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            ))}
          </Col>

          <Col lg={4}>
            <Card className="shadow">
              <Card.Body>
                <h4 className="mb-3">Order Summary</h4>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between mb-2"
                  >
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>Rs.{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong className="text-success">
                    Rs.{getTotal().toFixed(2)}
                  </strong>
                </div>

                {!showForm ? (
                  <Button
                    variant="success"
                    size="lg"
                    className="w-100"
                    onClick={() => setShowForm(true)}
                  >
                    Proceed to Checkout
                  </Button>
                ) : (
                  <Form onSubmit={handleSubmitOrder}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Your Name"
                        value={orderData.name}
                        onChange={(e) =>
                          setOrderData({ ...orderData, name: e.target.value })
                        }
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Your Address"
                        value={orderData.address}
                        onChange={(e) =>
                          setOrderData({
                            ...orderData,
                            address: e.target.value,
                          })
                        }
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="Phone Number"
                        value={orderData.phone}
                        onChange={(e) =>
                          setOrderData({ ...orderData, phone: e.target.value })
                        }
                        required
                      />
                    </Form.Group>
                    <div className="d-grid gap-2">
                      <Button type="submit" variant="danger" size="lg">
                        Place Order
                      </Button>
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setShowForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </Form>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Cart;
