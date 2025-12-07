import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

const About = () => {
  const stats = [
    { icon: '⏰', number: '5 Days', text: 'Of pizza excellence' },
    { icon: '😊', number: '10', text: 'Happy customers' },
    { icon: '🍕', number: '20+', text: 'Pizzas delivered' }
  ]

  return (
    <div style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="border-0 shadow">
              <Card.Body className="p-5">
                <h1 className="text-center text-danger mb-4">About PizzaMania</h1>
                
                <p className="lead text-center mb-4">
                  Welcome to PizzaMania, where passion meets pizza! Since 1995, we've been serving 
                  the most delicious, authentic pizzas made with love and the finest ingredients.
                </p>
                
                <p className="text-center mb-5">
                  Our story began with a simple dream to create the perfect pizza that brings families 
                  and friends together. Today, we're proud to be your neighborhood's favorite pizza destination.
                </p>

                <Row className="text-center mt-5">
                  {stats.map((stat, index) => (
                    <Col md={4} key={index} className="mb-4">
                      <div className="display-1 mb-3">{stat.icon}</div>
                      <h3 className="text-danger fw-bold">{stat.number}</h3>
                      <p className="text-muted">{stat.text}</p>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default About