import React from 'react'
import { NavLink as RouterNavLink } from 'react-router-dom'
import { Collapse, Navbar, NavbarToggler, Nav, NavItem, NavLink } from 'reactstrap'
import iconUrl from '../mangudai.png'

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
      <Navbar dark expand='sm' className='pl-0 pr-0'>
        <RouterNavLink className='navbar-brand' exact to='/'>
          <img src={iconUrl} width='30' height='30' alt='' />
        </RouterNavLink>
        <NavbarToggler onClick={this.toggle} />
        <Collapse isOpen={this.state.isOpen} navbar>
          <Nav navbar>
            <NavItem>
              <RouterNavLink className='nav-link' exact to='/'>Home</RouterNavLink>
            </NavItem>
            <NavItem>
              <RouterNavLink className='nav-link' to='/editor'>Editor</RouterNavLink>
            </NavItem>
            <NavItem>
              <RouterNavLink className='nav-link' to='/docs'>Docs</RouterNavLink>
            </NavItem>
          </Nav>
          <Nav className='ml-auto' navbar>
            <NavItem>
              <NavLink href='https://github.com/mangudai'>GitHub</NavLink>
            </NavItem>
          </Nav>
        </Collapse>
      </Navbar>
    )
  }
}
