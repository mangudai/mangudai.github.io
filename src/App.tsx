import React from 'react'
import { HashRouter as Router, Route, Switch, Redirect } from 'react-router-dom'
import { AppNavbar } from './AppNavbar'
import { AppFooter } from './AppFooter'
import { Playground } from './Playground/Playground'
import { Home } from './Home/Home'
import './base/index.scss'

export const App = () => (
  <React.Fragment>
    <Router>
      <React.Fragment>
        <AppNavbar />
        <Switch>
          <Route exact path='/' component={Home} />
          <Route path='/playground' component={Playground} />
          <Route path='*'><Redirect to='/' /></Route>
        </Switch>
        <AppFooter />
      </React.Fragment>
    </Router>
  </React.Fragment>
)
