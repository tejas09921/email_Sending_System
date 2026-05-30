import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../services/api"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState({ type: "", message: "" })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setStatus({ type: "", message: "" })

    if (!name || !email || !password) {
      setStatus({ type: "error", message: "Please fill all fields." })
      return
    }

    try {
      setLoading(true)
      const response = await API.post(
        "/auth/register",
        {
          name,
          email,
          password
        }
      )
      setStatus({ type: "success", message: response.data || "Registration completed." })
      setTimeout(() => navigate("/"), 1000)
    } catch (error) {
      const message = error.response?.data || "Registration failed."
      setStatus({ type: "error", message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-950 px-4">
      <div className="bg-slate-900 p-8 md:p-10 rounded-2xl w-full max-w-md shadow-2xl border border-slate-800">
        <h1 className="text-3xl md:text-4xl font-bold text-cyan-400 text-center">
          Create Account
        </h1>
        <p className="text-slate-400 text-sm text-center mt-2">
          Join and start managing email communication from one panel.
        </p>
        <form className="mt-8 space-y-4" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Enter Name"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-cyan-500 text-slate-950 p-3 rounded-lg font-bold hover:bg-cyan-400 transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Creating..." : "Register"}
          </button>
          {status.message && (
            <p className={status.type === "error" ? "text-red-400 text-sm" : "text-green-400 text-sm"}>
              {status.message}
            </p>
          )}
        </form>
        <p className="text-sm text-slate-400 mt-6 text-center">
          Already have an account?{" "}
          <Link className="text-cyan-400 hover:text-cyan-300" to="/">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}