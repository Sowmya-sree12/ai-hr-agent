import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, AlertCircle } from 'lucide-react'
import { api } from '../api/apiClient'
import { LoadingSpinner, ErrorMessage, SuccessMessage } from '../components/UIComponents'

export default function HRScreeningPage() {
  const { candidateId } = useParams()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [formData, setFormData] = useState({
    availability: '',
    notice_period: '',
    graduation_year: '',
    additional_notes: ''
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await api.getHRQuestions(candidateId)
        setQuestions(response.data.questions)
        setError('')
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load HR questions')
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [candidateId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validation
    if (!formData.availability.trim()) {
      setError('Please provide your availability')
      return
    }
    if (!formData.notice_period.trim()) {
      setError('Please provide your notice period')
      return
    }

    setSubmitting(true)
    setError('')
    try {
      const response = await api.submitHRScreening(candidateId, {
        availability: formData.availability,
        notice_period: formData.notice_period,
        graduation_year: formData.graduation_year ? parseInt(formData.graduation_year) : null,
        additional_notes: formData.additional_notes || null
      })
      setSuccess(true)
      
      // Redirect to scheduling after 2 seconds
      setTimeout(() => {
        navigate(`/scheduling/${candidateId}`)
      }, 2000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit HR screening')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-slate-300">Loading HR questions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">HR Screening</h1>
          <p className="text-slate-300">Please provide information about your availability and background</p>
        </div>

        {success && (
          <SuccessMessage message="✓ HR Screening completed successfully! Redirecting to scheduling..." />
        )}

        {/* Form */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Questions Display */}
            <div className="mb-8 p-4 bg-slate-700/30 rounded-lg border border-slate-600/50">
              <h3 className="font-semibold text-indigo-400 mb-3">HR Screening Questions:</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {questions.map((q, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-indigo-400 font-medium">{idx + 1}.</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability */}
            <div>
              <label className="block text-sm font-medium mb-2">
                What is your current availability for interviews?
              </label>
              <input
                type="text"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                placeholder="e.g., Available from next Monday, 2 weeks notice"
                className="input-field"
              />
            </div>

            {/* Notice Period */}
            <div>
              <label className="block text-sm font-medium mb-2">
                What is your notice period?
              </label>
              <select
                name="notice_period"
                value={formData.notice_period}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select notice period</option>
                <option value="Immediate">Immediate</option>
                <option value="1 week">1 week</option>
                <option value="2 weeks">2 weeks</option>
                <option value="1 month">1 month</option>
                <option value="2 months">2 months</option>
                <option value="3 months">3 months</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Graduation Year */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Graduation Year (Optional)
              </label>
              <input
                type="number"
                name="graduation_year"
                value={formData.graduation_year}
                onChange={handleChange}
                placeholder="e.g., 2020"
                className="input-field"
              />
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                name="additional_notes"
                value={formData.additional_notes}
                onChange={handleChange}
                placeholder="Any additional information you'd like to share..."
                rows="4"
                className="input-field"
              />
            </div>

            {/* Error Message */}
            {error && <ErrorMessage message={error} />}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting || success}
              className="btn-primary w-full disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <LoadingSpinner /> Processing...
                </>
              ) : success ? (
                <>
                  <CheckCircle className="inline mr-2" size={20} /> Redirecting...
                </>
              ) : (
                'Continue to Scheduling'
              )}
            </button>
          </form>
        </div>

        {/* Info */}
        <div className="mt-8 p-4 glass rounded-lg border border-indigo-500/30">
          <p className="text-sm text-slate-300">
            <span className="text-indigo-400 font-medium">Next Step:</span> We'll schedule your interview based on your availability.
          </p>
        </div>
      </div>
    </div>
  )
}
