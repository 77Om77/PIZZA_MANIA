import React from 'react'
import { Container, Row, Col, Button, Card } from 'react-bootstrap'

const Home = ({ setCurrentPage }) => {
  const features = [
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Get your pizza delivered in 30 minutes or less!'
    },
    {
      icon: '🌿',
      title: 'Fresh Ingredients',
      description: 'We use only the freshest ingredients in all our pizzas'
    },
    {
      icon: '❤️',
      title: 'Made with Love',
      description: 'Every pizza is crafted with care and passion'
    }
  ]

  return (
    <div className="page-container">
      <section className="hero-section">
        <Container>
          <div className="text-center">
            <h1 className="display-3 fw-bold mb-4">Welcome to PizzaMania!</h1>
            <p className="lead mb-4 fs-4">Delicious pizzas delivered fresh to your door</p>
            <Button 
              variant="success" 
              size="lg" 
              className="px-5 py-3 fw-bold"
              onClick={() => setCurrentPage('menu')}
            >
              Order Now
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5 display-4 fw-bold text-primary">Why Choose Us?</h2>
          <Row>
            {features.map((feature, index) => (
              <Col md={4} key={index} className="mb-4">
                <Card className="h-100 text-center border-0 fade-in">
                  <Card.Body className="p-4">
                    <div className="display-1 mb-3">{feature.icon}</div>
                    <Card.Title className="h4 text-primary">{feature.title}</Card.Title>
                    <Card.Text className="text-muted">{feature.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default Home