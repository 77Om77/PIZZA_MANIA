import React from "react";
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  Badge,
} from "react-bootstrap";

const Navbar = ({ currentPage, setCurrentPage, cartCount }) => {
  const handleNavClick = (page) => {
    setCurrentPage(page);
    // Update URL hash for better UX
    window.location.hash = page;
  };

  return (
    <BootstrapNavbar bg="primary" variant="dark" expand="lg" fixed="top">
      <Container>
        <BootstrapNavbar.Brand
          href="#"
          onClick={() => handleNavClick("home")}
          className="fw-bold fs-2"
        >
          🍕 PizzaMania
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              active={currentPage === "home"}
              onClick={() => handleNavClick("home")}
              className="fw-semibold mx-1"
            >
              Home
            </Nav.Link>
            <Nav.Link
              active={currentPage === "menu"}
              onClick={() => handleNavClick("menu")}
              className="fw-semibold mx-1"
            >
              Menu
            </Nav.Link>
            <Nav.Link
              active={currentPage === "about"}
              onClick={() => handleNavClick("about")}
              className="fw-semibold mx-1"
            >
              About
            </Nav.Link>
            <Nav.Link
              active={currentPage === "contact"}
              onClick={() => handleNavClick("contact")}
              className="fw-semibold mx-1"
            >
              Contact
            </Nav.Link>
            <Nav.Link
              active={currentPage === "cart"}
              onClick={() => handleNavClick("cart")}
              className="fw-semibold mx-1 position-relative"
            >
              🛒 Cart
              {cartCount > 0 && (
                <Badge
                  bg="success"
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
