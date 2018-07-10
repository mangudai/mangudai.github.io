import React from 'react'
import { Container, Row, Col } from 'reactstrap'
import { PageTitle } from '../base/PageTitle'
import { MonacoEditor, example } from './MonacoEditor/MonacoEditor'
import { AppNavbar } from '../AppNavbar'

export const Editor = () => (
  <Container className='d-flex flex-column align-self-stretch'>
    <PageTitle title='Editor - Mangudai' />
    <AppNavbar />
    <Row className='flex-grow-1'>
      <Col className='d-flex flex-column align-self-stretch' style={{ maxHeight: 'calc(100vh - 100px)' }}>
        <MonacoEditor code={example} />
      </Col>
    </Row>
  </Container>
)
