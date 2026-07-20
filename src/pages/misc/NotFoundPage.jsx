import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-light-bg text-center px-4">
      <h1 className="text-5xl font-bold text-primary">404</h1>
      <p className="text-text-secondary mt-2">This page doesn't exist.</p>
      <Link to="/login" className="mt-6 text-primary font-medium hover:underline">
        Back to login
      </Link>
    </div>
  )
}

export default NotFoundPage
