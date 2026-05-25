import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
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

    const users = JSON.parse(localStorage.getItem('users')) || []

    const user = users.find(
      (u) =>
        u.email === formData.email &&
        u.password === formData.password
    )

    if (!user) {
      toast.error('Invalid Credentials')
      return
    }

    localStorage.setItem('loggedInUser', JSON.stringify(user))

    toast.success('Login Successful')

    navigate('/dashboard')
  }

  return (
    <div className='main-container'>
      <form className='form-box' onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>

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

        <button type='submit'>Login</button>

        <Link className='reset-link' to='/reset-password'>
          Forgot Password?
        </Link>

        <p>
          Don't have an account? <Link to='/'>Signup</Link>
        </p>
      </form>
    </div>
  )
}

export default Login