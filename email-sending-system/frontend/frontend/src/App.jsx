import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom"
import { useEffect, useState } from "react"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import ResetPassword from "./pages/ResetPassword"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("email-system-user"))
  )

  useEffect(() => {
    const syncAuth = () => {
      setIsAuthenticated(Boolean(localStorage.getItem("email-system-user")))
    }

    window.addEventListener("storage", syncAuth)
    window.addEventListener("auth-changed", syncAuth)

    return () => {
      window.removeEventListener("storage", syncAuth)
      window.removeEventListener("auth-changed", syncAuth)
    }
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
        />
        <Route
          path="/register"
          element={<Register />}
        />
        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/" replace />}
        />
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App