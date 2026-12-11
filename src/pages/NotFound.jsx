import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="panel not-found-box" aria-labelledby="not-found-heading">
      <p className="not-found-code">404</p>
      <h1
        id="not-found-heading"
        className="page-title"
        style={{ marginTop: '0.5rem' }}
      >
        Page not found
      </h1>
      <p className="page-subtitle" style={{ margin: '0 auto 1.5rem' }}>
        The page you requested does not exist. Check the address or return to
        the journal home page.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
