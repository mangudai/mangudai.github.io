import * as React from 'react'
import { Container, Row, Col } from 'reactstrap'
import { Editor, example } from './Editor/Editor'

export const Playground = () => (
  <Container>
    <Row>
      <Col>
        <h1>Age of Empires 2 Random Map Scripting Playground</h1>
      </Col>
    </Row>
    <Row>
      <Col>
        <Editor code={example} height={700} />
      </Col>
    </Row>
  </Container>
)
