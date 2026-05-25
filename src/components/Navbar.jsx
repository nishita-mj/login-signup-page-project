import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('loggedInUser'))

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    navigate('/login')
  }

  return (
    <div className='navbar'>
      <h2>AuthProject</h2>

      <div className='nav-links'>
        <Link to='/dashboard'>Dashboard</Link>
        <Link to='/change-password'>Change Password</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className='user-box'>
        <span>{user?.name}</span>
      </div>
    </div>
  )
}

export default Navbar