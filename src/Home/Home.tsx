import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'reactstrap'
import { PageTitle } from '../base/PageTitle'
import { AppNavbar } from '../AppNavbar'
import logo from '../../mangudai.png'

export const Home = () => (
  <Container>
    <PageTitle title='Mangudai - Age of Empires 2 Random Map Scripting for humans' />
    <AppNavbar />
    <Row>
      <Col lg={8} style={{ margin: '3rem auto 7rem auto' }}>
        <h1 className='display-1 mb-4'>
          <img src={logo} alt='' className='mr-4 mr-lg-5' />
          <span className='align-middle'>Mangudai</span>
        </h1>
        <div>
          <p>
            Make impressive AoE2 maps using the best tools in the world.
          </p>
          <p>
            Mangudai aims to provide documentation, tutorials, syntax highlighting, autocomplete, error checking and much more.
          </p>
          <p>
            The project is currently under development. <a href='https://github.com/mangudai/mangudai' target='_blank'>Come and help!</a>
          </p>
        </div>
      </Col>
    </Row>
    <Row className='justify-content-between'>
      <Col xs={12} md={6} lg={5} className='mb-4'>
        <h2>Learn to create maps</h2>
        <div className='mt-4 mb-4'>
          <p>
            Random maps in AoE2 are text files with instructions for the game.
            You can find them in your game folder and open with any text editor.
          </p>
          <p>
            Learn the structure of a random map and see detailed lists of terrains and units.
          </p>
        </div>
        <Link to='/docs/quick-start' className='btn btn-primary'>Quick start</Link>
      </Col>
      <Col xs={12} md={6} lg={5} className='mb-4'>
        <h2>Create or edit a map</h2>
        <div className='mt-4 mb-4'>
          Try the superior map authoring experience. Get syntax highlighting and error checking.
        </div>
        <Link to='/editor' className='btn btn-primary mr-2'>Online editor</Link>
        <a
          href='https://marketplace.visualstudio.com/items?itemName=deltaidea.aoe2-rms'
          target='_blank'
          className='btn btn-secondary'
        >
          VS Code extension
        </a>
      </Col>
    </Row>
  </Container>
)
