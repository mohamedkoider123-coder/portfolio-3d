import { Component } from 'react'

// Keeps a broken 3D scene from unmounting the whole page.
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    document.body.classList.remove('is-locked')
    if (this.props.onError) this.props.onError()
  }

  render() {
    if (this.state.failed) return this.props.fallback || null
    return this.props.children
  }
}
