import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { MessageCircle, CheckCircle, Loader } from 'lucide-react'
import { api } from '../api/apiClient'
import { LoadingSpinner, ErrorMessage, SuccessMessage } from '../components/UIComponents'
import Timer from "../components/Timer";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function InterviewPage() {
    const navigate = useNavigate();
  const { candidateId } = useParams()
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await api.getInterviewQuestions(candidateId)
        setQuestions(response.data.questions)
        setAnswers(new Array(response.data.questions.length).fill(''))
        setError('')
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load interview questions')
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [candidateId])

  const handleAnswerChange = (value) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

//   const handleNext = () => {
//     if (currentQuestion < questions.length - 1) {
//       setCurrentQuestion(currentQuestion + 1)
//     }
//   }
// const handleNext = () => {
//   if (!questions || questions.length === 0) return;

//   if (currentQuestion < questions.length - 1) {
//     setCurrentQuestion(prev => prev + 1);
//   } else {
//     if (!candidateId) {
//       console.error("candidateId missing");
//       return;
//     }

//     navigate(`/hr-screening/${candidateId}`);
//   }
// }
const handleNext = () => {
  if (!questions || questions.length === 0) return;

  const isLast = currentQuestion === questions.length - 1;

  console.log("isLast:", isLast);

  if (!isLast) {
    setCurrentQuestion(prev => prev + 1);
  } else {
    if (!candidateId) {
      console.error("No candidateId");
      return;
    }

    navigate(`/hr-screening/${candidateId}`);
  }
};

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    // Validate all answers are filled
    if (answers.some(answer => !answer.trim())) {
      setError('Please answer all questions before submitting')
      return
    }

    setSubmitting(true)
    try {
      const response = await api.submitInterviewAnswers(candidateId, {
        answers: answers
      })
      setResult(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit interview answers')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-slate-300">Loading interview questions...</p>
        </div>
      </div>
    )
  }

  if (result) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="card border-green-500/30 bg-green-500/5 text-center">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-4">Interview Complete!</h1>
            <div className="grid grid-cols-2 gap-4 my-8">
              <div>
                <p className="text-sm text-slate-400">Your Score</p>
                <p className="text-4xl font-bold text-green-400">{result.score}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Stage</p>
                <p className="text-2xl font-bold text-indigo-400">{result.stage}</p>
              </div>
            </div>
            <p className="text-lg text-slate-300 mb-6">{result.reasoning}</p>
            {/* <button className="btn-primary" onClick={() => window.location.href = '/dashboard'}>
              View Dashboard
            </button> */}
            <button onClick={() => navigate(`/hr-screening/${candidateId}`)}>
  Continue to HR Round
</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Technical Interview</h1>
          <p className="text-slate-300">Answer the following questions to the best of your ability</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-slate-400">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-sm text-indigo-400 font-medium">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Error Message */}
        {error && <ErrorMessage message={error} />}

        {/* Question Card */}
        {questions.length > 0 && (
          <div className="card mb-8">
            <div className="flex items-start gap-3 mb-6">
              <MessageCircle className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
              <h2 className="text-2xl font-semibold text-white">
                {questions[currentQuestion]}
              </h2>
            </div>

            {/* Answer Input */}
            <textarea
              value={answers[currentQuestion]}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Enter your answer here..."
              rows="8"
              className="input-field mb-6"
            />

            {/* Answer Status */}
            <div className="bg-slate-700/20 rounded-lg p-3 mb-6 text-sm text-slate-400">
              {answers[currentQuestion].trim()
                ? `✓ Answer saved (${answers[currentQuestion].length} characters)`
                : '○ No answer yet'}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                disabled={currentQuestion === 0}
                className="btn-secondary flex-1 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  disabled={submitting || answers.some(a => !a.trim())}
                  className="btn-primary flex-1 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader className="animate-spin" size={20} /> Submitting...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={20} /> Submit Interview
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="btn-primary flex-1"
                >
                  Next →
                </button>
              )}
            </div>
          </div>
        )}

        {/* Question Indicator */}
        <div className="card">
          <p className="text-sm text-slate-400 mb-3">Jump to question:</p>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentQuestion(idx)}
                className={`
                  w-10 h-10 rounded-lg font-medium transition-all
                  ${idx === currentQuestion
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : answers[idx]?.trim()
                      ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                      : 'bg-slate-700/30 text-slate-400 hover:bg-slate-700/50'
                  }
                `}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
