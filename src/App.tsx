import Portfolio from './portfolio'

// The Make preview and the downloadable Next.js app share the same UI.
export default function App() {
  return <Portfolio path={window.location.pathname.replace(/\/+$/, '') || '/'} />
}
