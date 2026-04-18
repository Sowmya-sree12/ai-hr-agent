import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, AlertCircle, Upload, FileCheck, X } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import * as mammoth from 'mammoth'
import { api } from '../api/apiClient'
import { LoadingSpinner, ErrorMessage, SuccessMessage } from '../components/UIComponents'

// Set up PDF.js worker with fallback
try {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`
} catch (e) {
  console.warn('PDF.js worker setup warning:', e)
}

export default function ResumeUploadPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'backend',
    resume: '',
    job_description: ''
  });
  const [selectedFile, setSelectedFile] = useState(null)
  const [fileType, setFileType] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const extractTextFromPDF = async (file) => {
    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let fullText = ''

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const textContent = await page.getTextContent()
        const text = textContent.items.map(item => item.str || '').join(' ')
        fullText += text + ' '
      }

      return fullText.trim()
    } catch (err) {
      console.error('PDF extraction error:', err)
      throw new Error('Failed to extract text from PDF: ' + (err?.message || 'Unknown error'))
    }
  }

  const extractTextFromDocx = async (file) => {
    try {
      const arrayBuffer = await file.arrayBuffer()
      const result = await mammoth.extractRawText({ arrayBuffer })
      if (result.messages && result.messages.length > 0) {
        console.warn('Mammoth warnings:', result.messages)
      }
      return result.value || ''
    } catch (err) {
      console.error('Word document extraction error:', err)
      throw new Error('Failed to extract text from Word document: ' + (err?.message || 'Unknown error'))
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const fileName = file.name.toLowerCase()
    const isPDF = fileName.endsWith('.pdf')
    const isDocx = fileName.endsWith('.docx')
    const isDoc = fileName.endsWith('.doc')

    if (!isPDF && !isDocx && !isDoc) {
      setError('Please upload a PDF or Word document (.pdf, .docx, or .doc)')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB')
      return
    }

    setSelectedFile(file)
    setFileType(isPDF ? 'PDF' : 'Word')
    setError('')

    // Extract text from the file
    try {
      let extractedText = ''
      
      if (isPDF) {
        try {
          extractedText = await extractTextFromPDF(file)
        } catch (pdfErr) {
          console.error('PDF extraction failed:', pdfErr)
          setError('Failed to extract PDF. Please try a different file or paste content manually.')
          setSelectedFile(null)
          setFileType(null)
          return
        }
      } else if (isDocx || isDoc) {
        try {
          extractedText = await extractTextFromDocx(file)
        } catch (docErr) {
          console.error('Word document extraction failed:', docErr)
          setError('Failed to extract Word document. Please try a different file.')
          setSelectedFile(null)
          setFileType(null)
          return
        }
      }

      if (!extractedText || extractedText.trim().length === 0) {
        setError('Could not extract text from the document. Please check the file is not encrypted or corrupted.')
        setSelectedFile(null)
        setFileType(null)
        return
      }

      // Verify minimum text length
      if (extractedText.length < 20) {
        setError('Extracted text is too short. Please upload a document with more content.')
        setSelectedFile(null)
        setFileType(null)
        return
      }

      setFormData(prev => ({
        ...prev,
        resume: extractedText
      }))
    } catch (err) {
      console.error('File upload error:', err)
      setError(err.message || 'Error processing file')
      setSelectedFile(null)
      setFileType(null)
    }
  }

  const clearFile = () => {
    setSelectedFile(null)
    setFileType(null)
    setFormData(prev => ({
      ...prev,
      resume: ''
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Validation
    if (!formData.name.trim()) {
      setError('Please enter candidate name')
      return
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter valid email')
      return
    }
    if (!formData.resume.trim() || formData.resume.length < 20) {
      setError('Please enter a valid resume (minimum 20 characters)')
      return
    }

    setLoading(true)
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        resume: formData.resume,
        job_description: formData.job_description || null
      }
      
      console.log('Submitting resume with payload:', {
        ...payload,
        resume: payload.resume.substring(0, 100) + '...' // Log first 100 chars
      })
      
      const response = await api.ingestResume(payload)
      
      console.log('Resume submitted successfully:', response.data)
      
      setSuccess(true)
      setResult(response.data)
      setFormData({
        name: '',
        email: '',
        role: 'backend',
        resume: '',
        job_description: ''
      })
      clearFile()

      // Auto redirect to interview after 2 seconds
      setTimeout(() => {
        navigate(`/interview/${response.data.candidate_id}`)
      }, 2000)
    } catch (err) {
      console.error('Resume submission error:', err)
      const errorMsg = err.response?.data?.detail || err.message || 'Failed to process resume. Please try again.'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 gradient-text">Upload Resume</h1>
          <p className="text-lg text-slate-300">
            Start the screening process by submitting a resume. Our AI will analyze it instantly.
          </p>
        </div>

        {/* Form */}
        <div className="card mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Candidate Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="input-field"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="input-field"
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium mb-2">Position</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input-field"
              >
                <option value="backend">Backend Engineer</option>
                <option value="frontend">Frontend Engineer</option>
                <option value="data">Data Engineer</option>
                <option value="fullstack">Full Stack Engineer</option>
              </select>
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-medium mb-2">Resume / CV</label>

              {selectedFile ? (
                <div className="bg-slate-700/30 border border-green-500/50 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileCheck className="w-5 h-5 text-green-400" />
                      <div>
                        <p className="font-medium text-green-400">{selectedFile.name}</p>
                        <p className="text-xs text-slate-400">
                          {(selectedFile.size / 1024).toFixed(2)} KB • {fileType}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="p-1 hover:bg-slate-600 rounded transition-colors"
                      title="Remove file"
                    >
                      <X className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                  <p className="text-xs text-green-400 mt-2">✓ Document processed successfully</p>
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer relative">
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={loading}
                  />
                  <Upload className="w-12 h-12 mx-auto mb-3 text-slate-400" />
                  <p className="font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-sm text-slate-400">PDF or Word document (.pdf, .docx, .doc)</p>
                  <p className="text-xs text-slate-500 mt-2">Maximum file size: 10MB</p>
                </div>
              )}

              <p className="text-xs text-slate-400 mt-2">
                Upload a PDF or Word document. Text will be automatically extracted for ATS screening.
              </p>

              {/* Manual Text Entry Fallback */}
              {!selectedFile && (
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <p className="text-xs text-slate-400 mb-3">Or paste resume content manually:</p>
                  <textarea
                    value={formData.resume}
                    onChange={(e) => setFormData(prev => ({ ...prev, resume: e.target.value }))}
                    placeholder="Paste your resume content here (minimum 20 characters)..."
                    rows="6"
                    className="input-field"
                  />
                </div>
              )}
            </div>

            {/* Job Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Job Description (Optional)</label>
              <textarea
                name="job_description"
                value={formData.job_description}
                onChange={handleChange}
                placeholder="Paste job description to match against resume..."
                rows="6"
                className="input-field"
              />
            </div>

            {/* Error/Success Messages */}
            {error && <ErrorMessage message={error} />}
            {success && result && (
              <SuccessMessage
                message={`✓ Resume processed! Score: ${result.score}/100 - Status: ${result.status}`}
              />
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <LoadingSpinner /> Processing...
                </>
              ) : (
                <>
                  <Upload size={20} /> Process Resume
                </>
              )}
            </button>
          </form>
        </div>

        {/* Result Display */}
        {result && success && (
          <div className="card border-green-500/30 bg-green-500/5">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3">Screening Complete</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-slate-400">Score</p>
                    <p className="text-2xl font-bold text-green-400">{result.score}/100</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Status</p>
                    <p className={`text-2xl font-bold ${
                      result.status === 'Selected' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {result.status}
                    </p>
                  </div>
                </div>
                <p className="text-slate-300">
                  Redirecting to interview questions in 2 seconds...
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold mb-3 text-indigo-400">What happens next?</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>✓ AI analyzes your resume</li>
              <li>✓ Skills are extracted automatically</li>
              <li>✓ Matched against job requirements</li>
              <li>✓ Initial screening score is calculated</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-semibold mb-3 text-purple-400">Resume Tips</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>✓ Include relevant technical skills</li>
              <li>✓ Highlight years of experience</li>
              <li>✓ Mention key technologies used</li>
              <li>✓ Add quantifiable achievements</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
