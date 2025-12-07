import React, { useState } from 'react'
import { Container, Row, Col, Button, Card, ButtonGroup, Alert } from 'react-bootstrap'

const Menu = ({ cart, setCart, setCurrentPage }) => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [showAlert, setShowAlert] = useState(false)
  const [alertMessage, setAlertMessage] = useState('')

  const menuItems = [
    { id: 1, name: "Margherita", price: 180, category: "vegetarian", description: "Fresh tomatoes, mozzarella, and basil", image: "https://t3.ftcdn.net/jpg/04/44/86/70/360_F_444867086_79U7yvSiS6LaEWo8nN0ZYX8CJ7NhvhJh.jpg" },
    { id: 2, name: "Cheese Garlic Bread", price: 319, category: "bread", description: "Garlic bread with mozzarella cheese", image: "https://t4.ftcdn.net/jpg/06/21/86/43/360_F_621864330_WE1GJ2l5mI3t3DP2uJSo1Yo9FHvKz5y3.jpg" },
    { id: 3, name: "Volcano", price: 399, category: "specialty", description: "Molten cheese erupting from the center", image: "https://www.dominos.com.sg/ManagedAssets/SG/product/PXVH/SG_PXVH_en_hero_12860.jpg?v-1810547859" },
    { id: 4, name: "Veggie Supreme", price: 350, category: "vegetarian", description: "Bell peppers, mushrooms, onions, olives", image: "https://images.pexels.com/photos/10790638/pexels-photo-10790638.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 5, name: "Stuff Garlic Bread", price: 350, category: "bread", description: "Stuffed with surprises", image: "https://static.vecteezy.com/system/resources/thumbnails/032/733/473/small/freshly-baked-homemade-garlic-bread-with-a-mouthwatering-fragrance-generative-ai-photo.jpg" },
    { id: 6, name: "BBQ Chicken", price: 200, category: "specialty", description: "BBQ sauce, grilled chicken, red onions", image: "https://t3.ftcdn.net/jpg/04/66/13/12/360_F_466131230_uvu28StoPnC0deMwIUb06KzkKze78YGm.jpg" },
    { id: 7, name: "Four Cheese", price: 250, category: "vegetarian", description: "Mozzarella, cheddar, parmesan, goat cheese", image: "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 8, name: "Kulhad Pizza", price: 150, category: "specialty", description: "Indian street food style pizza in a kulhad", image: "https://mir-s3-cdn-cf.behance.net/projects/404/8de9de201433113.Y3JvcCwxMDgwLDg0NCwwLDExNw.png" }
  ]

  const categories = [
    { key: 'all', label: 'All' },
    { key: 'vegetarian', label: 'Vegetarian' },
    { key: 'bread', label: 'Breads & Sides' },
    { key: 'specialty', label: 'Specialty' }
  ]

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id)
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
    
    setAlertMessage(`${item.name} added to cart!`)
    setShowAlert(true)
    setTimeout(() => setShowAlert(false), 3000)
  }

  return (
    <div className="page-container">
      <Container>
        {showAlert && (
          <Alert variant="success" className="text-center">
            {alertMessage}
          </Alert>
        )}
        
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-primary">Our Delicious Menu</h1>
          <p className="lead text-muted">Choose from our wide variety of mouth-watering pizzas</p>
        </div>

        <div className="text-center mb-5">
          <ButtonGroup>
            {categories.map(category => (
              <Button
                key={category.key}
                variant={activeCategory === category.key ? 'primary' : 'outline-primary'}
                onClick={() => setActiveCategory(category.key)}
                className="mx-1 category-btn"
              >
                {category.label}
              </Button>
            ))}
          </ButtonGroup>
        </div>

        <Row>
          {filteredItems.map(item => (
            <Col lg={4} md={6} className="mb-4" key={item.id}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Img 
                  variant="top" 
                  src={item.image} 
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold text-primary">{item.name}</Card.Title>
                  <Card.Text className="text-muted flex-grow-1">{item.description}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <h5 className="text-success mb-0">Rs.{item.price}</h5>
                    <Button 
                      variant="primary" 
                      onClick={() => addToCart(item)}
                      className="rounded-pill px-4"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  )
}

export default Menu