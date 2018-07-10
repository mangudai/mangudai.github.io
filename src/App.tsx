import React from 'react'
import { HashRouter as Router, Route, Switch, Redirect } from 'react-router-dom'
import { Editor } from './Editor/Editor'
import { Home } from './Home/Home'
import './base/index.scss'

export const App = () => (
  <React.Fragment>
    <Router>
      <React.Fragment>
        <Switch>
          <Route exact path='/' component={Home} />
          <Route path='/editor' component={Editor} />
          <Route path='*'><Redirect to='/' /></Route>
        </Switch>
      </React.Fragment>
    </Router>
  </React.Fragment>
)
