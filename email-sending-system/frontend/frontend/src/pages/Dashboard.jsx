import Navbar from "../components/Navbar"
import { useMemo, useState } from "react"
import API from "../services/api"

export default function Dashboard() {
  const [singleEmail, setSingleEmail] = useState({ to: "", subject: "", body: "" })
  const [bulkEmail, setBulkEmail] = useState({ emails: "", subject: "", body: "" })
  const [scheduledEmail, setScheduledEmail] = useState({ recipient: "", subject: "", body: "", sendTime: "" })
  const [activity, setActivity] = useState([])
  const [loading, setLoading] = useState(false)

  const metrics = useMemo(() => {
    const sent = activity.filter((item) => item.type === "single").length
    const bulk = activity.filter((item) => item.type === "bulk").length
    const scheduled = activity.filter((item) => item.type === "schedule").length
    return [
      { label: "Single Emails", value: sent },
      { label: "Bulk Campaigns", value: bulk },
      { label: "Scheduled Jobs", value: scheduled }
    ]
  }, [activity])

  const addActivity = (type, message) => {
    setActivity((prev) => [
      { id: Date.now(), type, message, at: new Date().toLocaleString() },
      ...prev
    ])
  }

  const sendSingleEmail = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await API.post("/email/send", singleEmail)
      addActivity("single", response.data || "Single email sent.")
      setSingleEmail({ to: "", subject: "", body: "" })
    } catch (error) {
      addActivity("single", error.response?.data || "Single email failed.")
    } finally {
      setLoading(false)
    }
  }

  const sendBulkEmail = async (e) => {
    e.preventDefault()
    const emails = bulkEmail.emails
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)

    try {
      setLoading(true)
      const response = await API.post("/email/send-bulk", {
        emails,
        subject: bulkEmail.subject,
        body: bulkEmail.body
      })
      addActivity("bulk", response.data || "Bulk emails sent.")
      setBulkEmail({ emails: "", subject: "", body: "" })
    } catch (error) {
      addActivity("bulk", error.response?.data || "Bulk email failed.")
    } finally {
      setLoading(false)
    }
  }

  const scheduleEmail = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await API.post("/email/schedule", scheduledEmail)
      addActivity("schedule", response.data || "Email scheduled.")
      setScheduledEmail({ recipient: "", subject: "", body: "", sendTime: "" })
    } catch (error) {
      addActivity("schedule", error.response?.data || "Scheduling failed.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="p-6 md:p-10">
        <h2 className="text-3xl md:text-4xl font-bold">Dashboard</h2>
        <p className="text-slate-400 mt-2">
          User-friendly workspace to send, schedule, and monitor emails.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <p className="text-slate-400">{metric.label}</p>
              <p className="text-3xl mt-2 font-bold text-cyan-300">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          <form onSubmit={sendSingleEmail} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="text-xl font-semibold text-cyan-300">Send Single Email</h3>
            <input className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" placeholder="Recipient email" value={singleEmail.to} onChange={(e) => setSingleEmail({ ...singleEmail, to: e.target.value })} />
            <input className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" placeholder="Subject" value={singleEmail.subject} onChange={(e) => setSingleEmail({ ...singleEmail, subject: e.target.value })} />
            <textarea className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none min-h-28" placeholder="Message body" value={singleEmail.body} onChange={(e) => setSingleEmail({ ...singleEmail, body: e.target.value })} />
            <button className="bg-cyan-500 text-slate-950 px-5 py-2 rounded-lg font-semibold hover:bg-cyan-400 disabled:opacity-50" disabled={loading}>
              Send Now
            </button>
          </form>

          <form onSubmit={sendBulkEmail} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="text-xl font-semibold text-cyan-300">Send Bulk Email</h3>
            <input className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" placeholder="Emails separated by comma" value={bulkEmail.emails} onChange={(e) => setBulkEmail({ ...bulkEmail, emails: e.target.value })} />
            <input className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" placeholder="Campaign subject" value={bulkEmail.subject} onChange={(e) => setBulkEmail({ ...bulkEmail, subject: e.target.value })} />
            <textarea className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none min-h-28" placeholder="Campaign body" value={bulkEmail.body} onChange={(e) => setBulkEmail({ ...bulkEmail, body: e.target.value })} />
            <button className="bg-cyan-500 text-slate-950 px-5 py-2 rounded-lg font-semibold hover:bg-cyan-400 disabled:opacity-50" disabled={loading}>
              Send Bulk
            </button>
          </form>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <form onSubmit={scheduleEmail} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="text-xl font-semibold text-cyan-300">Schedule Email</h3>
            <input className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" placeholder="Recipient email" value={scheduledEmail.recipient} onChange={(e) => setScheduledEmail({ ...scheduledEmail, recipient: e.target.value })} />
            <input className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" placeholder="Subject" value={scheduledEmail.subject} onChange={(e) => setScheduledEmail({ ...scheduledEmail, subject: e.target.value })} />
            <textarea className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none min-h-28" placeholder="Message body" value={scheduledEmail.body} onChange={(e) => setScheduledEmail({ ...scheduledEmail, body: e.target.value })} />
            <input type="datetime-local" className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none" value={scheduledEmail.sendTime} onChange={(e) => setScheduledEmail({ ...scheduledEmail, sendTime: e.target.value })} />
            <button className="bg-emerald-500 text-slate-950 px-5 py-2 rounded-lg font-semibold hover:bg-emerald-400 disabled:opacity-50" disabled={loading}>
              Schedule
            </button>
          </form>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-xl font-semibold text-cyan-300">Recent Activity</h3>
            <div className="mt-4 space-y-3 max-h-80 overflow-auto pr-1">
              {activity.length === 0 ? (
                <p className="text-slate-400 text-sm">No activity yet. Send your first email.</p>
              ) : (
                activity.map((item) => (
                  <div key={item.id} className="bg-slate-800 rounded-lg p-3">
                    <p className="font-medium capitalize">{item.type} action</p>
                    <p className="text-sm text-slate-300 mt-1">{item.message}</p>
                    <p className="text-xs text-slate-500 mt-2">{item.at}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}