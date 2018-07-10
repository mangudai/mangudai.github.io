import { Component } from 'react'

export class PageTitle extends Component<{ title: string }> {
  componentDidMount () {
    document.title = this.props.title
  }

  render () {
    return null
  }
}
