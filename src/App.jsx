
import { Link, Route, Routes } from 'react-router-dom'
import Homepage from "./assets/homepage/homepage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route
        path="*"
        element={
          <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <h1>Page not found</h1>
              <Link to="/" style={{ display: 'inline-block', marginTop: '1rem', color: '#d93492' }}>
                Return home
              </Link>
            </div>
          </main>
        }
      />
    </Routes>
  )
}

export default App
