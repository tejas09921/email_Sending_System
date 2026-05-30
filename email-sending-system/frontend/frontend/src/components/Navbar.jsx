import { useNavigate } from "react-router-dom"

export default function Navbar({ title = "Email Sending System" }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("email-system-user")
    localStorage.removeItem("email-system-token")
    window.dispatchEvent(new Event("auth-changed"))
    navigate("/")
  }

  return (
    <div className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Admin Panel</p>
        <h1 className="text-xl md:text-2xl font-bold text-cyan-300">
          {title}
        </h1>
      </div>
      <button
        onClick={handleLogout}
        className="bg-cyan-500 text-slate-950 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400 transition"
      >
        Logout
      </button>
    </div>
  )
}