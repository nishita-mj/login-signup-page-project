import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

function Signup() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.password) {
      toast.error('All fields are required')
      return
    }

    const users = JSON.parse(localStorage.getItem('users')) || []

    const exists = users.find((u) => u.email === formData.email)

    if (exists) {
      toast.error('User already exists')
      return
    }

    users.push(formData)

    localStorage.setItem('users', JSON.stringify(users))

    toast.success('Signup Successful')

    navigate('/login')
  }

  return (
    <div className='main-container'>
      <form className='form-box' onSubmit={handleSubmit}>
        <h1>Create Account</h1>

        <input
          type='text'
          placeholder='Full Name'
          name='name'
          onChange={handleChange}
        />

        <input
          type='email'
          placeholder='Email Address'
          name='email'
          onChange={handleChange}
        />

        <input
          type='password'
          placeholder='Password'
          name='password'
          onChange={handleChange}
        />

        <button type='submit'>Signup</button>

        <p>
          Already have an account? <Link to='/login'>Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Signup