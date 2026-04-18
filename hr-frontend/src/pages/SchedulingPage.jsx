// import { useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { Calendar, Link, CheckCircle } from 'lucide-react'
// import { api } from '../api/apiClient'
// import { ErrorMessage, SuccessMessage } from '../components/UIComponents'


// export default function SchedulingPage() {
//   const { candidateId } = useParams()
//   const navigate = useNavigate()
//   const [availability, setAvailability] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [result, setResult] = useState(null)
//   const [emailSent, setEmailSent] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault()

//     if (!availability.trim()) {
//       setError('Please provide your preferred meeting time')
//       return
//     }

//     setLoading(true)
//     setError('')
//     try {
//       const response = await api.scheduleInterview(candidateId, {
//         availability: availability
//       })
//       setResult(response.data)
//     } catch (err) {
//       setError(err.response?.data?.detail || 'Failed to schedule interview')
//     } finally {
//       setLoading(false)
//     }
//   }
//   const handleSchedule = async () => {
//   try {
//     const res = await fetch("/schedule", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         email: userEmail,   // make sure this exists
//         candidateId
//       })
//     });

//     const data = await res.json();

//     console.log(data);

//     // ✅ only after email is sent
//     if (data.message === "Email sent") {
//       setEmailSent(true);
//     }

//   } catch (error) {
//     console.error("Error sending email:", error);
//   }
// };

//   return (
//     <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-3xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-2 gradient-text">Schedule Interview</h1>
//           <p className="text-slate-300">Choose your preferred time for the interview</p>
//         </div>

//         {!result ? (
//           /* Scheduling Form */
//           <div className="card mb-8">
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Preferred Meeting Time
//                 </label>
//                 <textarea
//                   value={availability}
//                   onChange={(e) => setAvailability(e.target.value)}
//                   placeholder="e.g., Monday 2-5 PM EST, or Tuesday anytime"
//                   rows="4"
//                   className="input-field"
//                 />
//                 <p className="text-xs text-slate-400 mt-2">
//                   Provide your preferred time slot(s) and timezone
//                 </p>
//               </div>

//               {error && <ErrorMessage message={error} />}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
//               >
//                 <Calendar size={20} />
//                 {loading ? 'Scheduling...' : 'Schedule Interview'}
//               </button>
//             </form>
//           </div>
//         ) : (
//           /* Success Display */
//           <div className="card border-green-500/30 bg-green-500/5 mb-8">
//             <div className="flex items-start gap-4 mb-6">
//               <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
//               <div className="flex-1">
//                 <h2 className="text-2xl font-bold text-green-400 mb-2">Interview Scheduled!</h2>
//                 <p className="text-slate-300">Your interview has been confirmed and scheduled.</p>
//               </div>
//             </div>

//             {/* Meeting Details */}
//             <div className="space-y-4">
//               <div className="bg-slate-700/30 p-4 rounded-lg">
//                 <p className="text-sm text-slate-400 mb-1">Meeting Link</p>
//                 <div className="flex items-center gap-2">
//                   <Link className="w-5 h-5 text-indigo-400" />
//                   <code className="text-sm font-mono text-indigo-300 break-all">
//                     {result.meeting_link}
//                   </code>
//                 </div>
//               </div>

//               <div className="bg-slate-700/30 p-4 rounded-lg">
//                 <p className="text-sm text-slate-400 mb-1">Status</p>
//                 <p className="text-lg font-semibold text-green-400">{result.email_status}</p>
//               </div>

//               <div className="text-sm text-slate-300 p-4 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
//                 <p className="font-medium mb-2">What's next?</p>
//                 <ul className="space-y-1 text-slate-300">
//                   <li>✓ An email confirmation has been sent</li>
//                   <li>✓ Join the meeting at the scheduled time</li>
//                   <li>✓ Please arrive 5 minutes early</li>
//                   <li>✓ Ensure to have a stable internet connection</li>
//                 </ul>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             {emailSent && (
//   <button
//     onClick={() => navigate("/landing")}
//     className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
//   >
//     Return to Home
//   </button>
// )}
//             {/* <div className="flex gap-4 mt-6">
//               <button
//                 onClick={() => navigate('/landing')}
//                 className="btn-primary flex-1"
//               >
//                 Return to Home
//               </button>
              
//             </div> */}
//           </div>
//         )}

//         {/* Info Cards */}
//         <div className="grid md:grid-cols-2 gap-6">
//           <div className="card">
//             <h3 className="font-semibold mb-3 text-indigo-400">Interview Details</h3>
//             <ul className="space-y-2 text-sm text-slate-300">
//               <li>📋 Type: Technical + HR Screening</li>
//               <li>⏱️ Duration: ~45-60 minutes</li>
//               <li>🎤 Format: Virtual Meeting</li>
//               <li>📹 Requirements: Camera & Microphone</li>
//             </ul>
//           </div>
//           <div className="card">
//             <h3 className="font-semibold mb-3 text-purple-400">Preparation Tips</h3>
//             <ul className="space-y-2 text-sm text-slate-300">
//               <li>✓ Test your camera and microphone</li>
//               <li>✓ Prepare a quiet, professional setting</li>
//               <li>✓ Have your resume ready</li>
//               <li>✓ Research the company</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Link, CheckCircle } from 'lucide-react'
import { api } from '../api/apiClient'
import { ErrorMessage } from '../components/UIComponents'

export default function SchedulingPage() {
  const { candidateId } = useParams()
  const navigate = useNavigate()

  const [availability, setAvailability] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [emailSent, setEmailSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!availability.trim()) {
      setError('Please provide your preferred meeting time')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await api.scheduleInterview(candidateId, {
        availability: availability
      })

      setResult(response.data)

      // 🔥 IMPORTANT: trigger button
      setEmailSent(true)

    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to schedule interview')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">
            Schedule Interview
          </h1>
          <p className="text-slate-300">
            Choose your preferred time for the interview
          </p>
        </div>

        {!result ? (
          /* FORM */
          <div className="card mb-8">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Preferred Meeting Time
                </label>

                <textarea
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  placeholder="e.g., Monday 2-5 PM EST"
                  rows="4"
                  className="input-field"
                />

                <p className="text-xs text-slate-400 mt-2">
                  Provide your preferred time slot(s) and timezone
                </p>
              </div>

              {error && <ErrorMessage message={error} />}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Calendar size={20} />
                {loading ? 'Scheduling...' : 'Schedule Interview'}
              </button>

            </form>
          </div>
        ) : (
          /* SUCCESS SCREEN */
          <div className="card border-green-500/30 bg-green-500/5 mb-8">

            <div className="flex items-start gap-4 mb-6">
              <CheckCircle className="w-8 h-8 text-green-400 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-green-400 mb-2">
                  Interview Scheduled!
                </h2>
                <p className="text-slate-300">
                  Your interview has been confirmed and scheduled.
                </p>
              </div>
            </div>

            {/* Meeting Info */}
            <div className="space-y-4">

              <div className="bg-slate-700/30 p-4 rounded-lg">
                <p className="text-sm text-slate-400 mb-1">Meeting Link</p>
                <div className="flex items-center gap-2">
                  <Link className="w-5 h-5 text-indigo-400" />
                  <code className="text-sm text-indigo-300 break-all">
                    {result.meeting_link}
                  </code>
                </div>
              </div>

              <div className="bg-slate-700/30 p-4 rounded-lg">
                <p className="text-sm text-slate-400 mb-1">Status</p>
                <p className="text-lg font-semibold text-green-400">
                  {result.email_status}
                </p>
              </div>

              <div className="text-sm text-slate-300 p-4 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                <p className="font-medium mb-2">What's next?</p>
                <ul className="space-y-1">
                  <li>✓ An email confirmation has been sent</li>
                  <li>✓ Join the meeting at the scheduled time</li>
                  <li>✓ Please arrive 5 minutes early</li>
                  <li>✓ Ensure stable internet connection</li>
                </ul>
              </div>

            </div>

            {/* ✅ FINAL BUTTON */}
            {emailSent && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => navigate("/")}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  Return to Home
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  )
}