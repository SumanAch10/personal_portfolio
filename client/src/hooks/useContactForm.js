import { useState } from 'react'
import { submitContact } from '../utils/api'

const initialState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function useContactForm() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      await submitContact(form)
      setStatus('success')
      setForm(initialState)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err.message)
    }
  }

  function reset() {
    setStatus('idle')
    setErrorMessage('')
  }

  return { form, status, errorMessage, handleChange, handleSubmit, reset }
}
