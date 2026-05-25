import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

function ResetPassword() {
  const navigate = useNavigate()

  const [data, setData] = useState({
    email: '',
    newPassword: '',
  })

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const users = JSON.parse(localStorage.getItem('users')) || []

    const userIndex = users.findIndex(
      (u) => u.email === data.email
    )

    if (userIndex === -1) {
      toast.error('User not found')
      return
    }

    users[userIndex].password = data.newPassword

    localStorage.setItem('users', JSON.stringify(users))

    toast.success('Password Reset Successfully')

    navigate('/login')
  }

  return (
    <div className='main-container'>
      <form className='form-box' onSubmit={handleSubmit}>
        <h1>Reset Password</h1>

        <input
          type='email'
          placeholder='Enter Email'
          name='email'
          onChange={handleChange}
        />

        <input
          type='password'
          placeholder='New Password'
          name='newPassword'
          onChange={handleChange}
        />

        <button type='submit'>Reset Password</button>
      </form>
    </div>
  )
}

export default ResetPassword