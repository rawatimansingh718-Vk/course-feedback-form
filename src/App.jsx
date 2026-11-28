import { useState } from 'react'
import './App.css'

const initialForm = {
  name: '',
  studentId: '',
  rating: '',
  topics: [],
  comments: '',
}

const topicsList = ['HTML', 'CSS', 'JavaScript', 'Git', 'React']

function App() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [studentName, setStudentName] = useState('')

  const requiredComplete =
    form.name.trim() !== '' &&
    /^\d{8}$/.test(form.studentId) &&
    form.rating !== ''

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function handleTopic(topic, checked) {
    setForm(prev => ({
      ...prev,
      topics: checked
        ? [...prev.topics, topic]
        : prev.topics.filter(item => item !== topic),
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = 'Please enter your student name.'
    }

    if (!form.studentId) {
      newErrors.studentId = 'Student ID is required.'
    } else if (!/^\d{8}$/.test(form.studentId)) {
      newErrors.studentId = 'Student ID must contain exactly 8 digits.'
    }

    if (!form.rating) {
      newErrors.rating = 'Please select a rating.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setStudentName(form.name.trim())
      setSubmitted(true)
    }
  }

  function resetForm() {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
    setStudentName('')
  }

  return (
    <main className="page">
      <nav className="navbar">
        <a className="brand" href="#"><span>W</span> WebPro</a>
        <span className="nav-label">WEEK 13 · COURSE FEEDBACK</span>
      </nav>

      <header className="hero">
        <span className="eyebrow">YOUR VOICE MATTERS</span>
        <h1>Help us make<br /><em>learning better.</em></h1>
        <p>Your feedback helps us understand your learning experience and improve future classes.</p>
      </header>

      <section className="form-card">
        {submitted ? (
          <div className="success">
            <div className="success-icon">✓</div>
            <span className="eyebrow">FEEDBACK SUBMITTED</span>
            <h2>Thank you, {studentName}!</h2>
            <p>Your course feedback has been recorded successfully.</p>
            <button onClick={resetForm}>Submit another response ↗</button>
          </div>
        ) : (
          <>
            <div className="form-heading">
              <div>
                <span className="step">01 / COURSE EXPERIENCE</span>
                <h2>Course feedback</h2>
              </div>
              <span className="required">* Required</span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Student name <b>*</b></label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                  {errors.name && <small className="error">{errors.name}</small>}
                </div>

                <div className="field">
                  <label htmlFor="studentId">Student ID <b>*</b></label>
                  <input
                    id="studentId"
                    name="studentId"
                    type="text"
                    inputMode="numeric"
                    maxLength="8"
                    value={form.studentId}
                    onChange={e => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 8)
                      setForm(prev => ({ ...prev, studentId: value }))
                      setErrors(prev => ({ ...prev, studentId: '' }))
                    }}
                    placeholder="8-digit ID"
                  />
                  {errors.studentId && <small className="error">{errors.studentId}</small>}
                </div>
              </div>

              <div className="field">
                <label>How would you rate this course? <b>*</b></label>
                <div className="rating-options">
                  {[
                    { value: '5', stars: '⭐⭐⭐⭐⭐', label: 'Excellent' },
                    { value: '4', stars: '⭐⭐⭐⭐', label: 'Good' },
                    { value: '3', stars: '⭐⭐⭐', label: 'Average' },
                  ].map(item => (
                    <label key={item.value} className={`rating-card ${form.rating === item.value ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="rating"
                        value={item.value}
                        checked={form.rating === item.value}
                        onChange={handleChange}
                      />
                      <span className="stars">{item.stars}</span>
                      <span className="rating-label">{item.label}</span>
                    </label>
                  ))}
                </div>
                {errors.rating && <small className="error">{errors.rating}</small>}
              </div>

              <div className="field">
                <label>Topics covered well <span className="optional">(Optional)</span></label>
                <div className="topic-options">
                  {topicsList.map(topic => (
                    <label key={topic} className={`topic ${form.topics.includes(topic) ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={form.topics.includes(topic)}
                        onChange={e => handleTopic(topic, e.target.checked)}
                      />
                      <span>{form.topics.includes(topic) ? '✓' : '+'}</span>
                      {topic}
                    </label>
                  ))}
                </div>
              </div>

              <div className="field">
                <div className="comment-heading">
                  <label htmlFor="comments">Additional comments <span className="optional">(Optional)</span></label>
                  <span className={form.comments.length >= 300 ? 'count full' : 'count'}>
                    {form.comments.length}/300
                  </span>
                </div>
                <textarea
                  id="comments"
                  name="comments"
                  rows="4"
                  maxLength="300"
                  value={form.comments}
                  onChange={handleChange}
                  placeholder="Share your thoughts about the course..."
                />
                <div className="char-track">
                  <div style={{ width: `${form.comments.length / 300 * 100}%` }} />
                </div>
              </div>

              <button className="submit" type="submit" disabled={!requiredComplete}>
                Submit feedback <span>↗</span>
              </button>
              <p className="footnote">Your name, student ID, and course rating are required.</p>
            </form>
          </>
        )}
      </section>

      <footer>WEB PROGRAMMING · CONTROLLED COMPONENTS · REACT</footer>
    </main>
  )
}

export default App
