import { useState } from "react"
import { Link } from "react-router-dom"
import API from "../services/api"

export default function ResetPassword() {
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)

  const callApi = async (endpoint, payload, successMessage) => {
    try {
      setLoading(true)
      const response = await API.post(endpoint, payload)
      setStatus(response.data || successMessage)
    } catch (error) {
      const message = error.response?.data || "Request failed."
      setStatus(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-cyan-400">Reset Password</h1>
        <p className="text-slate-400 mt-2 text-sm">
          Use OTP flow to recover your account safely.
        </p>

        <div className="grid gap-4 mt-8">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Registered email"
            type="email"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
          />
          <button
            onClick={() => callApi("/auth/send-otp", { email }, "OTP sent to email.")}
            disabled={loading || !email}
            className="bg-cyan-500 text-slate-950 px-4 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition disabled:opacity-50"
          >
            Send OTP
          </button>

          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
          />
          <button
            onClick={() => callApi("/auth/verify-otp", { email, otp }, "OTP verified.")}
            disabled={loading || !email || !otp}
            className="bg-slate-700 px-4 py-3 rounded-lg font-semibold hover:bg-slate-600 transition disabled:opacity-50"
          >
            Verify OTP
          </button>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 outline-none"
          />
          <button
            onClick={() => callApi("/auth/reset-password", { email, newPassword }, "Password updated.")}
            disabled={loading || !email || !newPassword}
            className="bg-emerald-500 text-slate-950 px-4 py-3 rounded-lg font-semibold hover:bg-emerald-400 transition disabled:opacity-50"
          >
            Reset Password
          </button>
        </div>

        {status && <p className="mt-4 text-sm text-cyan-300">{status}</p>}

        <Link to="/" className="inline-block mt-6 text-sm text-cyan-400 hover:text-cyan-300">
          Back to login
        </Link>
      </div>
    </div>
  )
}
