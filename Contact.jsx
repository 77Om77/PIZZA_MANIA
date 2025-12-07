import React, { useState } from 'react'
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['69 Pizza Street', 'FC road, Pune']
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['7066807209', '9373643376']
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['info@pizzamania.com', 'orders@pizzamania.com']
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <Container>
        <h1 className="text-center text-danger mb-5">Contact Us</h1>
        
        <Row className="mb-5">
          {contactInfo.map((info, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="text-center border-0 shadow-sm h-100">
                <Card.Body className="p-4">
                  <div className="display-4 mb-3">{info.icon}</div>
                  <Card.Title>{info.title}</Card.Title>
                  {info.details.map((detail, i) => (
                    <Card.Text key={i} className="text-muted">{detail}</Card.Text>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="border-0 shadow">
              <Card.Body className="p-5">
                <h2 className="text-center mb-4">Send us a Message</h2>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  <div className="text-center">
                    <Button type="submit" variant="danger" size="lg" className="px-5">
                      Send Message
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Contact