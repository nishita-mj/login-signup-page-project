import { useState } from 'react'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'

function ChangePassword() {
  const [data, setData] = useState({
    oldPassword: '',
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
    const currentUser = JSON.parse(localStorage.getItem('loggedInUser'))

    const userIndex = users.findIndex(
      (u) => u.email === currentUser.email
    )

    if (users[userIndex].password !== data.oldPassword) {
      toast.error('Old password incorrect')
      return
    }

    users[userIndex].password = data.newPassword

    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem(
      'loggedInUser',
      JSON.stringify(users[userIndex])
    )

    toast.success('Password Changed Successfully')
  }

  return (
    <>
      <Navbar />

      <div className='main-container'>
        <form className='form-box' onSubmit={handleSubmit}>
          <h1>Change Password</h1>

          <input
            type='password'
            placeholder='Old Password'
            name='oldPassword'
            onChange={handleChange}
          />

          <input
            type='password'
            placeholder='New Password'
            name='newPassword'
            onChange={handleChange}
          />

          <button type='submit'>Update Password</button>
        </form>
      </div>
    </>
  )
}

export default ChangePassword