import * as React from 'react'
import { NavLink as RouterNavLink } from 'react-router-dom'
import {
  Container,
  Collapse,
  Navbar,
  NavbarToggler,
  Nav,
  NavItem,
  NavLink
} from 'reactstrap'

export class AppNavbar extends React.Component {
  state = {
    isOpen: false
  }

  toggle = () => {
    this.setState({
      isOpen: !this.state.isOpen
    })
  }

  render () {
    return (
      <Navbar dark expand='md'>
        <Container>
          <RouterNavLink className='navbar-brand' to='/'>Mangudai</RouterNavLink>
          <NavbarToggler onClick={this.toggle} />
          <Collapse isOpen={this.state.isOpen} navbar>
            <Nav navbar>
              <NavItem>
                <RouterNavLink className='nav-link' to='/playground'>Playground</RouterNavLink>
              </NavItem>
              <NavItem>
                <RouterNavLink className='nav-link' to='/learn'>Learn</RouterNavLink>
              </NavItem>
            </Nav>
            <Nav className='ml-auto' navbar>
              <NavItem>
                <NavLink href='https://github.com/mangudai'>GitHub</NavLink>
              </NavItem>
            </Nav>
          </Collapse>
        </Container>
      </Navbar>
    )
  }
}
